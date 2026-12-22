---
title: 반전 공식과 플랑셰렐 공식
summary: 곱셈 공식과 합성곱, 가우스 핵으로 함수를 푸리에 변환에서 되찾는 반전 공식을 증명하고, 제곱의 적분이 변환에서 그대로라는 플랑셰렐 공식과 하이젠베르크 불확정성 부등식을 얻는다.
concepts:
  - multiplication-formula-for-fourier-transform
  - convolution-on-the-line
  - gaussian-kernel
  - fourier-inversion-formula
  - plancherel-formula
  - heisenberg-uncertainty-principle
---

앞 단원에서는 함수에서 푸리에 변환으로 갔습니다. 이 단원은 되돌아오는 길을 냅니다. $\mathsf{F}f(\xi)$가 진동 $\exp(2\pi i x\xi)$의 양이라면, 그만큼의 진동을 모두 모아 $f$를 되찾을 수 있어야 합니다. 그러나 정의를 그대로 넣고 적분의 순서를 바꾸면 수렴하지 않는 적분이 나옵니다. 앞의 세 항목은 이 어려움을 피하는 도구입니다.

[[multiplication-formula-for-fourier-transform|푸리에 변환의 곱셈 공식]]은 변환을 한 함수에서 다른 함수로 옮깁니다. [[convolution-on-the-line|ℝ 위의 합성곱]]은 한 함수를 다른 함수의 무게로 평균하는 연산이고, 변환하면 곱이 됩니다. [[gaussian-kernel|가우스 핵]]은 넓이가 $1$이고 $0$ 가까이에 몰린 종 모양의 무게입니다. 이 무게로 $f$를 평균하면 실수 전체에서 고르게 $f$에 가까운 함수가 됩니다.

세 도구를 모으면 [[fourier-inversion-formula|푸리에 반전 공식]]이 나옵니다. $\mathsf{F}f$에 가우스 함수를 곱해 진동을 모은 것은 $f$를 가우스 핵으로 평균한 것과 같고, 가우스 핵을 좁히면 $f$가 됩니다. 되찾는 식에는 $\mathsf{F}f$도 알맞게 감소한다는 가정이 필요하지만, 변환이 같은 두 함수는 같다는 것에는 그 가정이 필요하지 않습니다. 급감소함수만 생각하면 푸리에 변환은 자기 자신으로 가는 전단사입니다.

[[plancherel-formula|플랑셰렐 공식]]은 $|f|^2$의 적분과 $|\mathsf{F}f|^2$의 적분이 같다는 것입니다. 여기서도 변환에 대한 가정은 없고, $|\mathsf{F}f|^2$의 적분이 수렴한다는 것까지 함께 증명합니다. [[heisenberg-uncertainty-principle|하이젠베르크 불확정성 부등식]]은 이 공식과 부분적분에서 나옵니다. 함수와 변환이 한꺼번에 좁은 곳에 몰려 있을 수 없다는 것이고, 등호가 성립하는 함수는 옮기고 진동을 곱한 가우스 함수뿐입니다.

책마다 이름을 나누는 방식이 다릅니다. 플랑셰렐 공식의 두 함수에 대한 꼴을 파스발 등식이라 부르는 책도 있습니다. 이 강의에서 파스발 정리는 푸리에 급수에 대한 것만 가리킵니다.
