---
title: 푸리에 변환
summary: 알맞게 감소하는 함수의 푸리에 변환을 정의하고, 옮기기와 크기 바꾸기, 미분과 곱셈의 맞바꿈, 급감소함수의 변환, 가우스 함수를 비롯한 예, 변환이 무한대에서 0 으로 간다는 것을 증명한다.
concepts:
  - fourier-transform
  - fourier-transform-symmetries
  - fourier-transform-and-derivatives
  - fourier-transform-of-rapidly-decreasing-functions
  - fourier-transform-of-gaussian
  - fourier-transform-examples
  - fourier-transform-vanishes-at-infinity
---

[[fourier-transform|푸리에 변환]]은 함수 $f$에 $\exp(-2\pi i x\xi)$를 곱해 실수 전체에서 적분한 값을 $\xi$의 함수로 본 것입니다. 앞 단원에서 정한 알맞게 감소하는 함수라면 이 적분은 모든 $\xi$에서 절대수렴하고, 결과는 유계인 연속함수입니다. 여기까지는 $|\exp(-2\pi i x\xi)| = 1$이라는 사실 하나에서 나옵니다.

그다음은 규칙입니다. [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]은 함수를 옮기고 늘이고 뒤집을 때 변환이 어떻게 바뀌는지를 적고, [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]은 미분이 변환 뒤에 $2\pi i\xi$를 곱하는 일이 된다는 것을 보입니다. 앞의 것은 치환이고 뒤의 것은 부분적분과 적분의 순서 바꾸기입니다. 뒤의 규칙을 되풀이하면 [[fourier-transform-of-rapidly-decreasing-functions|급감소함수의 푸리에 변환]]이 다시 급감소함수라는 것을 얻습니다.

[[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]은 이 강의에서 가장 자주 쓰는 계산입니다. $\exp(-\pi x^2)$은 자기 자신의 변환이고, $\exp(-\pi t x^2)$의 변환에서는 $t$가 $1/t$로 바뀝니다. [[fourier-transform-examples|푸리에 변환의 예]]에서는 $\exp(-2\pi t|x|)$의 변환을 구하고, 알맞게 감소하지만 변환은 그렇지 않은 함수를 만듭니다. 이 예 때문에, 변환을 다시 적분하는 정리에서는 변환이 알맞게 감소하는지를 늘 확인해야 합니다.

끝으로 [[fourier-transform-vanishes-at-infinity|푸리에 변환은 무한대에서 0 으로 간다]]는 것을 증명합니다. 진동수가 커질수록 빠른 진동이 서로 지워지기 때문이고, 증명에는 고른 연속과 꼬리의 어림이 함께 쓰입니다.

책마다 푸리에 변환의 지수와 앞에 붙는 상수가 다릅니다. 이 강의의 식을 다른 책과 견줄 때는 먼저 그 책의 정의를 확인하고 $\xi$의 눈금을 맞추어야 합니다.
