import * as THREE from 'three';

export interface TwoBoneIKResult {
  elbowPos: THREE.Vector3;
  wristPos: THREE.Vector3;
  upperQuat: THREE.Quaternion;
  lowerQuat: THREE.Quaternion;
}

const _toTarget = new THREE.Vector3();
const _dir = new THREE.Vector3();
const _poleVec = new THREE.Vector3();
const _bendNormal = new THREE.Vector3();
const _bendDir = new THREE.Vector3();
const _yAxis = new THREE.Vector3(0, -1, 0);
const _upperDir = new THREE.Vector3();
const _lowerDir = new THREE.Vector3();
const _mat = new THREE.Matrix4();
const _xAxis = new THREE.Vector3();
const _zAxis = new THREE.Vector3();

/**
 * Analytical, jitter-free 2-bone IK solver with pole vector control.
 * Bones point along local -Y (standard hanging arm convention).
 */
export function solveTwoBoneIK(
  shoulderPos: THREE.Vector3,
  targetWristPos: THREE.Vector3,
  poleTargetPos: THREE.Vector3,
  upperLen: number,
  lowerLen: number,
  outElbow: THREE.Vector3,
  outClampedWrist: THREE.Vector3,
  outUpperQuat: THREE.Quaternion,
  outLowerQuat: THREE.Quaternion
): void {
  _toTarget.subVectors(targetWristPos, shoulderPos);
  let dist = _toTarget.length();
  const minDist = Math.abs(upperLen - lowerLen) + 0.03;
  const maxDist = upperLen + lowerLen - 0.008;

  if (dist < 1e-5) {
    _dir.set(0, -1, 0);
    dist = minDist;
  } else {
    _dir.copy(_toTarget).divideScalar(dist);
  }

  const clampedDist = Math.max(minDist, Math.min(maxDist, dist));
  outClampedWrist.copy(shoulderPos).addScaledVector(_dir, clampedDist);

  // Law of cosines for shoulder angle
  const cosAngle =
    (upperLen * upperLen + clampedDist * clampedDist - lowerLen * lowerLen) /
    (2 * upperLen * clampedDist);
  const clampedCos = Math.max(-0.999, Math.min(0.999, cosAngle));
  const sinAngle = Math.sqrt(Math.max(0, 1 - clampedCos * clampedCos));

  // Project pole vector perpendicular to shoulder->target axis
  _poleVec.subVectors(poleTargetPos, shoulderPos);
  _poleVec.addScaledVector(_dir, -_poleVec.dot(_dir));
  if (_poleVec.lengthSq() < 1e-6) {
    _poleVec.set(0.3, -0.8, 0.5);
    _poleVec.addScaledVector(_dir, -_poleVec.dot(_dir));
  }
  _bendDir.copy(_poleVec).normalize();

  outElbow
    .copy(shoulderPos)
    .addScaledVector(_dir, upperLen * clampedCos)
    .addScaledVector(_bendDir, upperLen * sinAngle);

  // Build stable right-handed (det = +1) twist-free quaternions where local -Y aligns with bone direction
  const negUpper = _upperDir.subVectors(outElbow, shoulderPos).normalize().clone().negate();
  _bendNormal.crossVectors(_upperDir, _bendDir).normalize();
  if (_bendNormal.lengthSq() < 1e-5) {
    outUpperQuat.setFromUnitVectors(_yAxis, _upperDir);
  } else {
    _xAxis.copy(_bendNormal);
    _zAxis.crossVectors(_xAxis, negUpper).normalize();
    _mat.makeBasis(_xAxis, negUpper, _zAxis);
    outUpperQuat.setFromRotationMatrix(_mat);
  }

  const negLower = _lowerDir.subVectors(outClampedWrist, outElbow).normalize().clone().negate();
  _bendNormal.crossVectors(_lowerDir, _bendDir).normalize();
  if (_bendNormal.lengthSq() < 1e-5) {
    outLowerQuat.setFromUnitVectors(_yAxis, _lowerDir);
  } else {
    _xAxis.copy(_bendNormal);
    _zAxis.crossVectors(_xAxis, negLower).normalize();
    _mat.makeBasis(_xAxis, negLower, _zAxis);
    outLowerQuat.setFromRotationMatrix(_mat);
  }
}

/**
 * Smooth minimum-jerk 5th-order polynomial easing (authentic biological hand movement).
 */
export function minimumJerk(t: number): number {
  const c = Math.max(0, Math.min(1, t));
  const c3 = c * c * c;
  return c3 * (10 + c * (-15 + 6 * c));
}

/**
 * Cubic Hermite interpolation between two 3D points with tangent velocities.
 */
export function evalHermite(
  p0: THREE.Vector3,
  m0: THREE.Vector3,
  p1: THREE.Vector3,
  m1: THREE.Vector3,
  t: number,
  out: THREE.Vector3
): THREE.Vector3 {
  const u = Math.max(0, Math.min(1, t));
  const u2 = u * u;
  const u3 = u2 * u;
  const h00 = 2 * u3 - 3 * u2 + 1;
  const h10 = u3 - 2 * u2 + u;
  const h01 = -2 * u3 + 3 * u2;
  const h11 = u3 - u2;
  return out
    .set(0, 0, 0)
    .addScaledVector(p0, h00)
    .addScaledVector(m0, h10)
    .addScaledVector(p1, h01)
    .addScaledVector(m1, h11);
}
