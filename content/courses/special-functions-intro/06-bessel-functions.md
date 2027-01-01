---
title: 베셀 함수
summary: "감마함수의 역수로 베셀 함수의 급수를 정하고, 베셀 방정식의 해라는 것과 이웃한 차수의 점화식을 보인다. 생성함수에서 베셀 적분을, 지수함수의 급수에서 푸아송 적분을 얻고, 베셀 함수가 든 세 적분의 값을 구한다. 평면파를 르장드르 다항식으로 전개한 계수가 반정수 차수의 베셀 함수라는 것도 보인다."
concepts:
  - bessel-function
  - bessel-differential-equation
  - bessel-recurrence-relations
  - bessel-generating-function
  - poisson-integral-for-bessel-functions
  - integrals-of-bessel-functions
  - plane-wave-expansion
---

이 단원은 하나의 함수를 여러 얼굴로 봅니다. 베셀 함수는 급수로 정하지만, 미분방정식의 해이기도 하고 푸리에 계수이기도 하며 코사인의 가중평균에 거듭제곱을 곱한 것이기도 합니다. 어느 얼굴을 쓰느냐에 따라 쉬운 질문이 달라집니다. $0$ 근처의 모습은 급수가, 모든 실수에서의 크기는 적분 표시가 잘 보여 줍니다.

먼저 [[bessel-function|베셀 함수]]에서 급수를 정합니다. 계수에 $\Gamma$의 역수 $\mathsf{G}$를 쓰므로 차수가 음의 정수여도 분모가 $0$이 되는 일이 없고, $\operatorname{J}_{-n} = (-1)^n\operatorname{J}_n$이 급수에서 바로 나옵니다. 거듭제곱 $(x/2)^\nu$을 떼어 낸 나머지가 정함수라는 점이 이 단원의 계산을 짧게 합니다. 다음 [[bessel-differential-equation|베셀 방정식]]은 이 함수가 왜 $0$ 근처에서 유계인 해로 골라지는지를 말합니다. 앞서 배운 [[second-solution-at-a-regular-singular-point|확정 특이점에서의 둘째 해]]가 여기서 쓰입니다.

[[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]는 차수를 한 칸씩 옮기는 규칙입니다. 그 규칙을 차수 $\frac{1}{2}$에서 시작하면 사인과 코사인만으로 쓰이는 베셀 함수가 나옵니다. 정수 차수에서는 같은 규칙이 [[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 증명에 쓰입니다. 모든 정수 차수를 한꺼번에 담은 함수를 미분하면 자기 자신의 상수배가 되기 때문입니다.

[[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]은 정수가 아닌 차수에서도 쓸 수 있는 적분 표시입니다. 급수의 첫 항이 그대로 모든 $x$에서의 상한이 된다는 어림이 여기서 나옵니다. 이어지는 [[integrals-of-bessel-functions|베셀 함수가 든 적분]]에서는 점화식, 베셀 적분, 급수를 하나씩 써서 세 적분의 값을 구합니다. 세 증명을 견주어 보면 얼굴마다 쓰임이 다르다는 것을 알 수 있습니다.

마지막 [[plane-wave-expansion|평면파의 르장드르 전개]]는 앞 단원의 르장드르 다항식과 이 단원의 베셀 함수를 한 식에 모읍니다. $\exp(ixs)$를 $s$의 함수로 보고 르장드르 다항식으로 전개하면, $n$번째 계수는 $x$의 함수로서 차수가 $n + \frac{1}{2}$인 베셀 함수를 $\sqrt{x}$로 나눈 것의 상수배입니다. 계수를 구하는 적분에 로드리그 공식과 푸아송 적분을 차례로 쓰고, [[funk-hecke-formula|풍크–헤케 공식]]으로 구면 위의 식으로 옮깁니다.

읽을 때 차수의 범위를 눈여겨보십시오. 급수와 점화식은 모든 실수 차수에서, 푸아송 적분은 $-\frac{1}{2}$보다 큰 차수에서, 베셀 적분은 정수 차수에서만 성립합니다.
