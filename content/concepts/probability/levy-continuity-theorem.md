---
title: 레비의 연속성 정리
title_en: "Lévy's Continuity Theorem"
aliases: ["특성함수의 연속성 정리", "특성함수의 수렴과 약한 수렴", "Lévy's continuity theorem", "Lévy's convergence theorem", "continuity theorem for characteristic functions"]
kind: theorem
field: probability
msc: ["60E10", "60F05"]
level: grad
summary: "분포함수의 약한 수렴이 특성함수의 점별 수렴과 같다는 것을 증명한다. 극한의 후보인 분포함수를 미리 알지 못해도, 특성함수들의 점별 극한이 0 에서 연속이기만 하면 그 극한은 어떤 분포함수의 특성함수이고 분포함수들은 그 분포함수로 약하게 수렴한다."
requires: [characteristic-function-of-a-distribution, inversion-formula-for-characteristic-functions, helly-selection-theorem, weak-convergence-of-distribution-functions, distribution-function-and-stieltjes-mean, law-of-a-random-variable, arzela-bounded-convergence-theorem, complex-number, modulus-of-complex-number, convergence-of-complex-sequences, continuity-of-complex-operations, complex-exponential-function, derivative-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, uniform-riemann-sums, standard-normal-cumulative-function, maximum-of-finite-set, riemann-integral, independence-of-sigma-algebras]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "3.3절 Theorem 3.3.8 (p.41), 3.4절 Theorem 3.4.2 (p.42)"
    checked: original
    note: "출처 Theorem 3.3.8 의 1은 (3)의 한 방향이고 2는 (2)이다. 출처는 그 자리에서 증명을 적지 않는다. Theorem 3.4.2 는 이 정리로 평균이 기댓값으로 분포수렴한다는 것을 얻으며, 큰 수의 약한 법칙의 예시가 같은 대상이다."
  - ref: moshayedi-lectures-on-probability-theory
    loc: "2장 9절 Theorem 9.7 (p.59–60), Theorem 9.10 (p.60)"
    checked: original
    note: "출처 Theorem 9.7 은 극한의 측도가 주어진 경우로 (3)과 같고, 가우스 밀도와의 합성곱으로 증명한다. 출처 Theorem 9.10 은 0에서 연속인 극한만 주어진 경우로 (2)와 같으며 증명을 적지 않는다('No proof here.'). 이 항목은 둘을 한꺼번에, 먼 곳의 무게의 부등식과 헬리의 선택 정리로 증명한다."
  - ref: mathlib4-measure-theoretic-probability
    loc: "MeasureTheory/Measure/LevyConvergence.lean:65, 214"
    checked: original
    note: "출처 65행은 특성함수의 점별 극한이 0에서 연속이면 꼬리가 고르게 작다는 것이고, 이 항목의 (2)의 증명의 앞부분과 같은 길이다. 214행은 (3)에 해당한다."
  - ref: guney-theory-of-statistics
    loc: "6.2절 Theorem 6.7 (p.44), 6.5절 Example 6.21 (p.48)"
    checked: original
    note: "(2)와 (3)이 이 정리이다. 꼬리의 부등식으로 꼬리가 고르게 작다는 것을 얻고, 헬리의 선택 정리와 유일성으로 부분수열의 극한이 모두 같다는 것을 보이는 차례도 같다. 약한 수렴에서 특성함수의 수렴이 유계인 구간에서 고르다는 (1)은 이 정리의 진술에 들어 있지 않다. Example 6.21 은 기댓값만 있을 때의 큰 수의 약한 법칙이고, 예시와 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
분포함수는 [[law-of-a-random-variable|확률변수의 분포와 변수 바꾸기]]의 것이고, 약한 수렴과 분포수렴은 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]의 것이며, 특성함수는 [[characteristic-function-of-a-distribution|분포의 특성함수]]의 것이다. 복소수열의 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]], 복소수값 함수의 연속은 [[continuity-of-complex-operations|복소수 연산의 연속]]의 것이다. 아래에서 $F$는 분포함수이고 $(F_n)$은 분포함수의 열이다.

다음이 성립한다.

1. (약한 수렴에서 특성함수로) $(F_n)$이 $F$로 약하게 수렴하면, 모든 $R > 0$과 $\varepsilon > 0$에 대하여 자연수 $N$이 있어 $n \ge N$이고 $|t| \le R$이면 $|\varphi_{F_n}(t) - \varphi_F(t)| \le \varepsilon$이다.
2. (레비의 연속성 정리) $\psi : \mathbb{R} \to \mathbb{C}$가 $0$에서 연속이고, 모든 실수 $t$에서 $(\varphi_{F_n}(t))$가 $\psi(t)$로 수렴한다고 하자. 그러면 $\varphi_H = \psi$인 분포함수 $H$가 꼭 하나 있고 $(F_n)$은 $H$로 약하게 수렴한다.
3. (동치) $(F_n)$이 $F$로 약하게 수렴하는 것은 정확히 모든 실수 $t$에서 $(\varphi_{F_n}(t))$가 $\varphi_F(t)$로 수렴할 때이다. 따라서 자연수 $n$마다 주어진 확률공간 위의 확률변수 $X_n$의 열 $(X_n)$이 $F$로 분포수렴하는 것은 정확히 모든 실수 $t$에서 $(\varphi_{X_n}(t))$가 $\varphi_F(t)$로 수렴할 때이다.
:::

:::english
Let $F$ be a distribution function and $(F_n)$ a sequence of distribution functions.

1. If $(F_n)$ converges weakly to $F$, then for all $R > 0$ and $\varepsilon > 0$ there is $N$ such that $|\varphi_{F_n}(t) - \varphi_F(t)| \le \varepsilon$ whenever $n \ge N$ and $|t| \le R$.
2. (Lévy's continuity theorem) Let $\psi : \mathbb{R} \to \mathbb{C}$ be continuous at $0$ and suppose that $(\varphi_{F_n}(t))$ converges to $\psi(t)$ for every real $t$. Then there is exactly one distribution function $H$ with $\varphi_H = \psi$, and $(F_n)$ converges weakly to $H$.
3. $(F_n)$ converges weakly to $F$ if and only if $(\varphi_{F_n}(t))$ converges to $\varphi_F(t)$ for every real $t$. Hence a sequence $(X_n)$ of random variables, each on a given probability space depending on $n$, converges in distribution to $F$ if and only if $(\varphi_{X_n}(t))$ converges to $\varphi_F(t)$ for every real $t$.
:::

## 직관

독립인 확률변수의 합의 분포함수는 다루기 어렵지만 특성함수는 곱입니다. 그러니 특성함수의 극한만 구해서 분포의 극한을 알 수 있다면 일이 훨씬 쉬워집니다. 이 정리가 그것을 허락합니다.

(2)에서는 극한의 분포를 미리 알 필요도 없습니다. 특성함수들이 점마다 어떤 함수로 수렴한다는 것만 확인하면, 나머지 조건은 그 함수가 $0$에서 연속이라는 것 하나입니다. 이 조건은 무게가 달아나지 않는다는 것을 지켜 줍니다. $0$ 근처의 $t$는 수직선을 아주 천천히 감으므로, 그때 무게중심이 $1$에 가깝다면 대부분의 무게가 유계인 범위에 있습니다. 극한이 $0$에서 연속이면 이 일이 모든 큰 $n$에서 한꺼번에 일어납니다.

무게가 달아나지 않으면 헬리의 선택 정리가 극한의 후보를 만들어 주고, 특성함수의 유일성이 후보를 하나로 줄여 줍니다.

## 증명

:::idea
먼 곳의 무게는 $0$ 근처에서 $1 - \operatorname{Re}\varphi_{F_n}$을 적분한 값으로 눌린다. 점별 수렴과 유계 수렴 정리로 이 적분을 극한의 것과 견주면 꼬리가 고르게 작다는 것이 나온다. 그다음은 부분수열의 극한이 모두 같은 분포함수라는 것을 확인하는 일이다.
:::

:::hint
$\psi$가 $0$ 밖에서 적분가능한지는 알지 못한다. $1 - \operatorname{Re}\varphi_{F_n}$ 대신 그것과 $\varepsilon$ 가운데 큰 것을 적분하면 극한이 상수함수가 된다.
:::

:::hint
(1)에서는 모든 $\varphi_{F_n}$이 같은 $\delta$로 고르게 연속이라는 것을 보이고, $[-R, R]$을 짧은 간격의 유한 개의 점으로 덮으라.
:::

:::proof
"특성함수 항목"은 [[characteristic-function-of-a-distribution|분포의 특성함수]]이고, "약한 수렴 항목"은 [[weak-convergence-of-distribution-functions|분포함수의 약한 수렴]]이다.

**(1)** $\eta = \varepsilon/12$라 하자. 약한 수렴 항목의 (4)와 $F$의 양 끝의 극한에 의해, 모든 $n$에서 $F_n(-A) + 1 - F_n(A) \le \eta$이고 $F(-A) + 1 - F(A) \le \eta$인 $A > 0$이 있다. $|t - s| \le \eta/A$이면 특성함수 항목의 (3)의 (ii)에 의해
$$
\begin{aligned}
&|\varphi_{F_n}(t) - \varphi_{F_n}(s)| \le 5\eta, \\
&|\varphi_F(t) - \varphi_F(s)| \le 5\eta
\end{aligned}
$$
이다. 이웃한 간격이 $\eta/A$ 이하인 점 $-R = t_0 < \dots < t_m = R$을 잡는다. 코사인과 사인은 유계 연속이므로 약한 수렴 항목의 (2)에 의해 모든 $l$에서 $(\varphi_{F_n}(t_l))$은 $\varphi_F(t_l)$로 수렴한다. $N$을 $n \ge N$이면 모든 $l$에서 $|\varphi_{F_n}(t_l) - \varphi_F(t_l)| \le \eta$이도록 잡으면, $|t| \le R$인 $t$에서 가까운 $t_l$을 거쳐 차가 $11\eta \le \varepsilon$이다.

**(2)** 먼저 $(F_n)$의 꼬리가 고르게 작다는 것([[helly-selection-theorem|헬리의 선택 정리]]의 정의)을 보인다. $\varphi_{F_n}(0) = 1$이므로 $\psi(0) = 1$이다. $\varepsilon > 0$에 대하여 $|t| \le r$이면 $|\psi(t) - 1| \le \varepsilon$인 $r > 0$을 잡는다.
$$
\begin{aligned}
&u_n(t) \\
&\quad = \max\{1 - \operatorname{Re}\varphi_{F_n}(t),\ \varepsilon\}
\end{aligned}
$$
이라 하자. $u_n$은 연속이고 $0 \le u_n \le 2 + \varepsilon$이며, $|t| \le r$이면 $(u_n(t))$는 $\max\{1 - \operatorname{Re}\psi(t),\ \varepsilon\} = \varepsilon$으로 수렴한다. [[arzela-bounded-convergence-theorem|아르첼라의 유계 수렴 정리]]의 (1)에 의해 $(\int_{-r}^{r} u_n)$은 $2r\varepsilon$으로 수렴하므로, 어떤 $N$ 이상인 모든 $n$에서 $\int_{-r}^{r} u_n \le 3r\varepsilon$이다. 특성함수 항목의 (6)에 의해 그런 $n$에서
$$
\begin{aligned}
&F_n\bigl(-\tfrac{2}{r}\bigr) + 1 - F_n\bigl(\tfrac{2}{r}\bigr) \\
&\quad \le \frac{1}{r}\int_{-r}^{r} u_n(t)\,dt \le 3\varepsilon
\end{aligned}
$$
이다. $n < N$인 유한 개의 $n$에서는 $F_n(-K_n) + 1 - F_n(K_n) \le 3\varepsilon$인 $K_n > 0$이 각각 있으므로, $2/r$와 이들의 최댓값 $K$에서 모든 $n$의 부등식이 성립한다.

헬리의 선택 정리의 (2)의 (i)에 의해 $(F_n)$의 어떤 부분수열이 분포함수 $H$로 약하게 수렴한다. (1)에 의해 그 부분수열의 특성함수는 모든 $t$에서 $\varphi_H(t)$로 수렴하고, 한편 $\psi(t)$로 수렴하므로 $\varphi_H = \psi$이다. 그런 $H$는 [[inversion-formula-for-characteristic-functions|특성함수의 반전 공식과 유일성]]의 (3)의 (i)에 의해 하나뿐이다. 분포함수로 약하게 수렴하는 $(F_n)$의 어느 부분수열에도 같은 논법을 쓰면 그 극한의 특성함수가 $\psi$이므로 극한은 $H$이다. 헬리의 선택 정리의 (3)에 의해 $(F_n)$이 $H$로 약하게 수렴한다.

**(3)** 한 방향은 (1)이다. 거꾸로 $\varphi_F$는 연속이므로 $\psi = \varphi_F$로 (2)를 쓰면 $(F_n)$은 $\varphi_H = \varphi_F$인 $H$로 약하게 수렴하고, 유일성에 의해 $H = F$이다. 둘째 문장은 $\varphi_{X_n} = \varphi_{F_{X_n}}$이기 때문이다.
:::

## 예시와 반례

:::example[고르게 놓인 $n$개의 점과 리만 합]
$X_n$이 $1/n, 2/n, \dots, n/n$을 확률 $1/n$씩으로 값으로 가지면
$$
\varphi_{X_n}(t) = \frac{1}{n} \sum_{k=1}^{n} \exp\Bigl(\frac{itk}{n}\Bigr)
$$
입니다. 이것은 $\exp(itx)$의 $[0, 1]$ 위의 리만 합이므로 $t \ne 0$이면 $\int_0^1 \exp(itx)\,dx = (\exp(it) - 1)/(it)$로 수렴하고 $t = 0$이면 $1$로 수렴합니다. 극한은 $[0, 1]$에 고르게 놓인 무게의 특성함수이므로 (3)에 의해 $(X_n)$은 그 분포함수로 분포수렴합니다.
:::

:::example[기댓값만 있을 때의 큰 수의 약한 법칙]
$n$마다 $X_{n,1}, \dots, X_{n,n}$이 독립이고 모두 $X$와 같은 분포를 가지며 $\mathbb{E}(|X|) < \infty$, $\mathbb{E}(X) = \mu$라 합시다. 평균 $\frac{1}{n}(X_{n,1} + \dots + X_{n,n})$의 특성함수는 $\varphi_X(t/n)^n$입니다. 특성함수 항목의 (2)의 (iv)에 의해
$$
\begin{aligned}
&|\varphi_X(t/n)^n - \exp(it\mu)| \\
&\quad \le n\,|\varphi_X(t/n) - \exp(it\mu/n)|
\end{aligned}
$$
입니다. $\varphi_X(s)$와 $\exp(is\mu)$는 $s = 0$에서 값이 $1$로 같고 미분계수가 $i\mu$로 같으므로((4)의 (i)) 오른쪽은 $0$으로 갑니다. 따라서 평균은 상수 $\mu$로 분포수렴합니다. 분산이 있다고 가정하지 않았습니다.
:::

:::counterexample[극한이 $0$에서 연속이 아닌 경우]
$F_n(x) = \Phi(x/\sqrt{n})$이라 합시다. $\varphi_{F_n}(t) = \exp(-nt^2/2)$이므로 $t \ne 0$이면 $0$으로, $t = 0$이면 $1$로 수렴합니다. 점마다 극한이 있지만 $0$에서 연속이 아닙니다. 실제로 모든 $x$에서 $F_n(x)$는 $\Phi(0) = 1/2$로 수렴하고, 값이 $1/2$인 상수함수는 분포함수가 아닙니다. 무게가 양쪽으로 넓게 퍼져 어느 유계인 구간에도 남지 않습니다.
:::

## 확인 질문

:::check[(2)에서 $\psi$가 $0$에서 연속이라고만 했는데, 실제로는 $\mathbb{R}$ 전체에서 연속인가?]
그렇습니다. 결론에 의해 $\psi$는 어떤 분포함수의 특성함수이고, 특성함수는 모든 점에서 연속입니다.
:::

:::check[모든 $t$에서 $(\varphi_{X_n}(t))$가 $1$로 수렴하면 $(X_n)$은 어떻게 되는가?]
$1$은 상수 $0$의 특성함수이므로 (3)에 의해 $(X_n)$은 $0$으로 분포수렴합니다. 모든 $X_n$이 한 확률공간 위에 있으면 약한 수렴 항목의 (5)에 의해 $0$으로 확률수렴한다는 말과 같습니다.
:::
