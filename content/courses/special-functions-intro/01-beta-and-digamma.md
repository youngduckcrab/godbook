---
title: 베타 함수와 디감마 함수
summary: 올림 계승의 기본 성질과 크기를 정리하고, 복소 변수의 베타 적분이 감마함수 셋으로 쓰인다는 것을 증명해 여러 꼴의 적분을 계산한다. 감마함수의 로그 도함수인 디감마 함수의 급수, 적분 표시와 특수값을 구하고, 로그의 볼록으로 감마함수를 하나로 정하는 보어–몰레루프 정리에 이른다.
concepts:
  - rising-factorial
  - complex-beta-function
  - other-forms-of-the-beta-integral
  - digamma-function
  - digamma-integral-and-special-values
  - bohr-mollerup-theorem
---

푸리에 변환과 제타함수 강의의 6단원에서 만든 [[complex-gamma-function|복소 감마함수]], 그 역수인 정함수 $\mathsf{G}$([[gamma-limit-product|감마함수의 역수를 만드는 극한]]), [[extended-gamma-function|감마함수의 연장과 극]]을 먼저 읽는다고 가정합니다. 이상적분 강의의 [[limits-of-improper-integrals|이상적분과 극한의 순서]]와 [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]도 자주 씁니다. 이 단원은 감마함수에서 바로 자라나는 세 가지, 곧 올림 계승과 베타 함수와 디감마 함수를 다룹니다.

[[rising-factorial|올림 계승]] $a^{\overline{n}}$은 $a$에서 시작해 $1$씩 늘려 가며 $n$개를 곱한 것입니다. 감마함수의 몫 $\Gamma(a + n)/\Gamma(a)$와 같지만, $a$가 $0$ 이하의 정수여도 정해지고 그때에는 어느 길이부터 $0$이 됩니다. 이웃한 두 항의 비가 번호의 유리식인 급수를 다룰 때 계수를 올림 계승으로 쓰는 일이 많으므로, 이 항목의 두 가지를 눈여겨보기 바랍니다. 하나는 언제 $0$이 되는가이고, 다른 하나는 두 올림 계승의 몫이 $n^{a-b}$의 크기라는 것입니다. 앞의 것은 급수가 유한 합으로 끝나는지를, 뒤의 것은 급수가 수렴하는지를 따질 때 쓰입니다.

[[complex-beta-function|복소 변수의 베타 함수]]는 $u^{a-1}(1 - u)^{b-1}$을 $0$부터 $1$까지 적분한 것입니다. 확률분포를 다룰 때 양의 실수에서 만난 함수를 실수부가 양수인 복소수로 넓힌 것이고, 실수에서는 값이 같습니다. 부분적분에서 나오는 점화식을 $n$번 되풀이하면 앞에 올림 계승의 몫이 붙고, 적분은 $u = 0$ 가까이로 몰립니다. 그곳을 $n$배로 확대해 극한을 잡으면 감마 적분이 나타나고, $\operatorname{Beta}(a, b) = \Gamma(a)\,\Gamma(b)/\Gamma(a + b)$를 얻습니다. 이중적분을 쓰지 않는 대신 이상적분과 극한의 순서를 바꾸는 정리를 한 번 씁니다.

[[other-forms-of-the-beta-integral|베타 적분의 다른 꼴]]은 같은 적분을 치환해 본 모습들입니다. 사인과 코사인의 거듭제곱의 적분, $0$부터 무한대까지의 적분, $-1$부터 $1$까지의 적분이 모두 베타 함수의 값입니다. 반사 공식과 맞추면 $\int_0^\infty \frac{t^{x-1}}{1 + t}\,dt = \frac{\pi}{\sin(\pi x)}$가 나오고, [[elliptic-integrals-are-not-elementary|타원적분은 초등함수가 아니라는 정리]]에 나오는 $\frac{1}{\sqrt{1 - x^4}}$의 적분도 $\Gamma(1/4)$로 정확히 적힙니다.

[[digamma-function|디감마 함수]] $\digamma = \Gamma'/\Gamma$는 곱셈으로 된 감마함수의 등식을 덧셈으로 바꿉니다. 점화식은 $\digamma(s + 1) = \digamma(s) + \frac{1}{s}$이 되고, 반사 공식과 배가 공식도 더하고 빼는 식이 됩니다. $\mathsf{G}$로 가는 정함수의 열을 미분하면 디감마 함수의 급수가 바로 나오는데, 여기에 쓰는 것은 [[weierstrass-convergence-theorem|바이어슈트라스 수렴 정리]]입니다. [[digamma-integral-and-special-values|디감마 함수의 적분 표시와 특수값]]은 이 급수를 적분 하나로 모으고, 자연수와 반정수에서의 값을 조화수와 $\ln 2$로 구합니다. $\int_0^\infty (\ln t)\exp(-t)\,dt$가 오일러–마스케로니 상수의 부호를 바꾼 것이라는 사실도 여기서 나옵니다. 양의 실수에서 디감마 함수는 순증가하고 $\ln x$와의 차가 $\frac{1}{x}$보다 작습니다.

디감마 함수가 순증가한다는 것은 감마함수의 로그가 순볼록하다는 말입니다. [[bohr-mollerup-theorem|보어–몰레루프 정리]]는 이 성질이 감마함수를 골라낸다고 말합니다. 점화식 $f(x + 1) = x\,f(x)$와 $f(1) = 1$을 지키는 함수는 많지만, 로그가 볼록한 것은 감마함수 하나뿐입니다. 그래서 어떤 함수가 감마함수인지 알아보려면 세 조건만 확인하면 됩니다. 항목의 예시에서 배가 공식을 이 방법으로 다시 얻습니다.
