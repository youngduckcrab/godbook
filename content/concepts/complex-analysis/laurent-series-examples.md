---
title: 로랑 전개의 예
title_en: Examples of Laurent Expansions
aliases: [로랑 급수의 예, 로랑 계수의 계산, examples of Laurent series]
kind: proposition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "두 점에서만 정의되지 않는 유리함수 하나를 두 점 각각에서의 로랑 전개와 두 점을 모두 둘러싼 바깥 영역의 로랑 급수로 나타내, 같은 함수라도 영역에 따라 계수가 다르고 작은 원과 큰 원 위의 적분이 다르다는 것을 본다. 지수함수를 거듭제곱으로 나눈 함수의 로랑 계수를 계수의 첨자를 옮기는 방법으로 구한다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, factorial-from-zero, complex-plane-as-metric-space, annulus, complex-derivative, complex-derivative-rules, derivative-of-complex-exponential, complex-exponential-function, primitive-and-path-integral, path-in-the-complex-plane, path-integral, definition-of-pi, complex-series, absolute-convergence-of-complex-series, laurent-series, laurent-expansion, laurent-expansion-on-punctured-disk]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Theorem 4.4.2 의 증명 뒤 1/(1 − z) 의 전개 (p.107), 연습문제 4.4.5 (p.108)"
    checked: original
    note: "출처는 Theorem 4.4.2 의 증명 뒤 문단(p.107)에서 1/(1 − z) 를 ann(0; 1, ∞) 에서 (−1/z)·1/(1 − 1/z) 로 고쳐 써 음의 거듭제곱만 있는 로랑 급수를 얻는다. (1)의 (iii)은 같은 방법을 1/(z(z − 1)) 에 쓴 것이다. 연습문제 4.4.5(p.108)는 1/((z − 1)(z − 2)) 를 ann(0; 0, 1), ann(0; 1, 2), ann(0; 2, ∞) 에서 전개하게 한다. (1)은 한 유리함수를 영역마다 다르게 전개한다는 점에서 같은 발상이고, 함수와 영역(중심을 0 과 1 의 두 곳에 두는 것)이 다르다."
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, Example ex_expoversin, source/sec_LaurentSeries.ptx:378–447; Classification of Singularities 절, Example ex_sinoverz3, source/sec_classificationsingul.ptx:554–569; 8장 연습문제, source/exercises-chap8.ptx:310–324 (ex_8_4), 400–410, 419–445 (ex_8_6), 565–581; 4장 연습문제 ex_funints, source/exercises-chap4.ptx:808–862; 5장 연습문제, source/exercises-chap5.ptx:4–60 (ex_5_0), 102–201 (ex_5_1)"
    checked: original
    note: "출처의 Example ex_expoversin(sec_LaurentSeries.ptx:378–447)은 0 과 π 를 둘러싼 원 C[2, 3] 위의 exp(z)/sin(z) 의 적분을 0 과 π 둘레의 작은 두 원 위의 적분의 합으로 나누고, 각 점에서의 로랑 전개의 (z − a)⁻¹ 의 계수로 두 적분을 구한다. 예시 '두 작은 원의 d₁ 과 큰 원의 d₁'은 큰 원의 값이 두 작은 원의 값의 합이라는 점에서 같은 관찰이다. 8장 연습문제 565–581줄은 3/((1 − z)(z + 2)) 의 중심 0 의 로랑 급수를 |z| < 1, 1 < |z| < 2, 2 < |z| 의 세 영역에서 구하게 하고 부분분수를 힌트로 준다. ex_8_4(310–324줄)는 1/((z − 1)(z + 1)) 의 z = 1 을 중심으로 한 로랑 급수를 구하게 하고, 400–410줄의 연습문제는 |z − 1| > 1 에서 (z − 1)/(z − 2) 를 (z − 1)⁻ᵏ 의 급수로 나타내게 한다. (1)은 같은 함수의 영역마다의 급수와 다른 점을 중심으로 한 급수를 구한다는 점에서 이 연습문제들과 같은 발상이다. ex_8_6(419–445줄)은 cos z / z² 의 중심 0 의 로랑 급수를, Classification of Singularities 절의 Example ex_sinoverz3(sec_classificationsingul.ptx:554–569)는 sin(z)/z³ 의 중심 0 의 로랑 급수를 멱급수를 z³ 으로 나누어 구한다. (2)는 정함수의 멱급수를 거듭제곱으로 나눈다는 점에서 같은 발상이다. ex_5_1(exercises-chap5.ptx:102–201)은 원 C[0, 3] 위에서 exp z / z³ 등을 적분하게 하고 그 답을 πi 로 적으며, ex_5_0(4–60줄)은 정사각형 위의 exp(z²)/z³ 의 적분을 묻는다. (2)의 적분은 같은 꼴에서 exp(2z) 를 쓴 것이다. ex_5_1 의 1/(z² − 4) 의 C[0, 3] 위의 적분(답 0)은 두 극을 모두 둘러싼 원 위에서 값이 0 이 된다는 점에서 예시 '두 작은 원의 d₁ 과 큰 원의 d₁'의 큰 원의 값과 같은 관찰이다. 4장 연습문제 ex_funints(exercises-chap4.ptx:808–862)는 exp(z)/(z(z − 3)) 를 C[0, 2] 와 C[0, 4] 위에서 적분하게 해, 원이 둘러싸는 점에 따라 값이 다른 것을 보인다. (1)의 (iv)는 같은 관찰이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. 열린 공 $B(a, R)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 원환 영역은 [[annulus|원환 영역]], 정칙함수는 [[complex-derivative|복소 미분]], 원 경로 $\gamma_{a,r}$는 [[path-in-the-complex-plane|경로]], 경로 적분은 [[path-integral|경로 적분]], $\pi$는 [[definition-of-pi|원주율]], $\exp$는 [[complex-exponential-function|복소 지수함수]], 계승 $n!$은 [[factorial-from-zero]]의 것이다. 로랑 급수와 그 수렴은 [[laurent-series|로랑 급수]], 로랑 계수는 [[laurent-expansion|로랑 전개]], 한 점에서의 로랑 계수와 로랑 전개는 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 것이다.

1. (한 유리함수의 세 로랑 급수) $z$에서의 값이 $1/(z(z - 1))$인 함수 $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$는 정칙함수이다.
   - (i) $G = \mathbb{C} - \{1\}$, $a = 0$으로 볼 때 $f$의 $0$에서의 로랑 계수는 모든 $k \ge 0$에서 $c_k = -1$, $d_1 = -1$, $k \ge 2$에서 $d_k = 0$이다. 이 로랑 전개는 $B(0, 1) - \{0\}$ 위에서 $f$로 수렴한다.
   - (ii) $G = \mathbb{C} - \{0\}$, $a = 1$로 볼 때 $f$의 $1$에서의 로랑 계수는 모든 $k \ge 0$에서 $c_k = (-1)^{k+1}$, $d_1 = 1$, $k \ge 2$에서 $d_k = 0$이다. 이 로랑 전개는 $B(1, 1) - \{1\}$ 위에서 $f$로 수렴한다.
   - (iii) $V = \{z \in \mathbb{C} : 1 < |z|\}$라 하자. 중심이 $0$이고 모든 $c_k$가 $0$이며 $d_1 = 0$, $k \ge 2$에서 $d_k = 1$인 로랑 급수는 $V$ 위에서 $f$로 수렴한다. $1 < R_2$인 모든 실수 $R_2$에서 $\operatorname{ann}(0; 1, R_2) \subseteq V$이고, 이 계수가 $f$를 $\operatorname{ann}(0; 1, R_2)$로 제한한 함수의 로랑 계수이다.
   - (iv) 따라서 $0 < r < 1$이면 $\int_{\gamma_{0,r}} f = -2\pi i$이고 $\int_{\gamma_{1,r}} f = 2\pi i$이며, $1 < r$이면 $\int_{\gamma_{0,r}} f = 0$이다.
2. (거듭제곱으로 나눈 지수함수) $z$에서의 값이 $\exp(2z)\, z^{-3}$인 함수 $h : \mathbb{C} - \{0\} \to \mathbb{C}$는 정칙함수이고, $G = \mathbb{C}$, $a = 0$으로 볼 때 그 $0$에서의 로랑 계수는
   $$
   \begin{aligned}
   c_k &= \frac{2^{k+3}}{(k + 3)!} \quad (k \ge 0), \\
   d_1 &= 2, \quad d_2 = 2, \quad d_3 = 1, \\
   d_k &= 0 \quad (k \ge 4)
   \end{aligned}
   $$
   이다. 따라서 모든 양의 실수 $r$에서 $\int_{\gamma_{0,r}} h = 4\pi i$이다.
:::

:::english
1. (Three Laurent series of one rational function) The function $f : \mathbb{C} - \{0, 1\} \to \mathbb{C}$ with value $1/(z(z - 1))$ at $z$ is holomorphic.
   - (i) With $G = \mathbb{C} - \{1\}$ and $a = 0$, the Laurent coefficients of $f$ at $0$ are $c_k = -1$ for all $k \ge 0$, $d_1 = -1$, and $d_k = 0$ for $k \ge 2$. This Laurent expansion converges to $f$ on $B(0, 1) - \{0\}$.
   - (ii) With $G = \mathbb{C} - \{0\}$ and $a = 1$, the Laurent coefficients of $f$ at $1$ are $c_k = (-1)^{k+1}$ for all $k \ge 0$, $d_1 = 1$, and $d_k = 0$ for $k \ge 2$. This Laurent expansion converges to $f$ on $B(1, 1) - \{1\}$.
   - (iii) Let $V = \{z \in \mathbb{C} : 1 < |z|\}$. The Laurent series with center $0$, all $c_k = 0$, $d_1 = 0$ and $d_k = 1$ for $k \ge 2$ converges to $f$ on $V$. For every real $R_2 > 1$ we have $\operatorname{ann}(0; 1, R_2) \subseteq V$, and these are the Laurent coefficients of the restriction of $f$ to $\operatorname{ann}(0; 1, R_2)$.
   - (iv) Hence $\int_{\gamma_{0,r}} f = -2\pi i$ and $\int_{\gamma_{1,r}} f = 2\pi i$ for $0 < r < 1$, and $\int_{\gamma_{0,r}} f = 0$ for $r > 1$.
2. (An exponential divided by a power) The function $h : \mathbb{C} - \{0\} \to \mathbb{C}$ with value $\exp(2z)\, z^{-3}$ at $z$ is holomorphic, and with $G = \mathbb{C}$, $a = 0$ its Laurent coefficients at $0$ are $c_k = 2^{k+3}/(k + 3)!$ ($k \ge 0$), $d_1 = 2$, $d_2 = 2$, $d_3 = 1$, $d_k = 0$ ($k \ge 4$). Hence $\int_{\gamma_{0,r}} h = 4\pi i$ for every real $r > 0$.
:::

## 직관

[[laurent-expansion|로랑 전개]]의 계수는 원 위의 적분으로 정의되지만, 실제로 계수를 구할 때는 적분을 계산하지 않아도 됩니다. 어떤 방법으로든 그 영역에서 함수로 수렴하는 로랑 급수를 하나 찾으면 유일성에 의해 그것이 로랑 전개입니다. (1)은 등비급수로, (2)는 지수함수의 멱급수와 계수의 첨자를 옮기는 규칙으로 찾습니다.

(1)은 같은 함수라도 영역이 바뀌면 계수가 바뀐다는 것을 보여 줍니다. $0$ 둘레의 작은 원 안에는 $0$만, $1$ 둘레의 작은 원 안에는 $1$만 들어 있고, 반지름이 $1$보다 큰 원은 두 점을 모두 둘러쌉니다. 원 위의 적분은 그 영역의 $d_1$의 $2\pi i$배이므로 세 원에서 $-2\pi i$, $2\pi i$, $0$이 나옵니다.

## 증명

:::idea
영역마다 등비급수 $\sum w^k = 1/(1 - w)$를 $|w| < 1$인 알맞은 $w$로 써서, 그 영역에서 $f$로 수렴하는 로랑 급수를 찾고 유일성을 쓴다.
:::

:::hint
$0 < |z| < 1$에서 $1/(z(z - 1)) = -1/z - 1/(1 - z)$이다. $|z| > 1$에서는 $u = 1/z$로 두면 $1/(z(z - 1)) = u^2/(1 - u)$이다.
:::

:::proof
등비급수는 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)의 (i)이다. $|w| < 1$이면 복소수 $c$에서 $\sum_{k=0}^{\infty} c\,w^k = c/(1 - w)$이다.

**(1)의 정칙성.** [[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (i)과 (1)에 의해 $z$에서의 값이 $z(z - 1) = z^2 - z$인 함수는 정함수이고, 그 값이 $0$이 아닌 곳은 $\mathbb{C} - \{0, 1\}$이다. 같은 항목의 (3)의 (iv)에 의해 그 역수인 $f$는 정칙함수이다.

**(1)의 (i).** $G = \mathbb{C} - \{1\}$은 [[primitive-and-path-integral|원시함수와 경로 적분]]의 (4)의 (i)에 의해 열린집합이고 $G - \{0\} = \mathbb{C} - \{0, 1\}$이다. $|z| < 1$이면 $z \ne 1$이므로 $B(0, 1) \subseteq G$이다. $0 < |z| < 1$이라 하자. 멱급수 부분은 등비급수에서 $c = -1$, $w = z$로 두면 수렴하고 합이 $-1/(1 - z)$이다. 음의 거듭제곱 부분의 항은 $-z^{-1}$, $0$, $0$, …이므로 [[complex-series|복소 급수]]의 (4)를 $K = 1$로 쓰면 수렴하고 합이 $-z^{-1}$이다. 그 둘의 합은
$$
\begin{aligned}
-\frac{1}{z} - \frac{1}{1 - z} &= \frac{-(1 - z) - z}{z(1 - z)} \\
&= \frac{1}{z(z - 1)}
\end{aligned}
$$
이다. 따라서 이 로랑 급수는 $B(0, 1) - \{0\}$ 위에서 $f$로 수렴하고, [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (6)을 $R = 1$로 쓰면 그 계수가 $f$의 $0$에서의 로랑 계수이다.

**(1)의 (ii).** $G = \mathbb{C} - \{0\}$은 같은 이유로 열린집합이고 $G - \{1\} = \mathbb{C} - \{0, 1\}$이다. $|z - 1| < 1$이면 $z \ne 0$이므로 $B(1, 1) \subseteq G$이다. $0 < |z - 1| < 1$이라 하고 $w = -(z - 1)$로 두면 $|w| < 1$이다. [[power-of-a-complex-number]]의 (3)의 (i)에 의해 $(-1)^{k+1}(z - 1)^k = -\bigl((-1)^k (z - 1)^k\bigr) = -w^k$이므로, 멱급수 부분은 등비급수에서 $c = -1$로 두면 수렴하고 합이 $-1/(1 - w) = -1/z$이다. 음의 거듭제곱 부분은 (i)과 같이 수렴하고 합이 $(z - 1)^{-1}$이다. 그 둘의 합은
$$
\begin{aligned}
\frac{1}{z - 1} - \frac{1}{z} &= \frac{z - (z - 1)}{z(z - 1)} \\
&= \frac{1}{z(z - 1)}
\end{aligned}
$$
이다. 같은 항목의 (6)을 $R = 1$로 쓰면 된다.

**(1)의 (iii).** $z \in V$이면 $|z| > 1 > 0$이므로 $z \ne 0$이고, $u = z^{-1}$로 두면 $|u| = |z|^{-1} < 1$이다. 멱급수 부분은 부분합이 모두 $0$이므로 수렴하고 합이 $0$이다. [[laurent-series|로랑 급수]]의 (1)에 의해 음의 거듭제곱 부분이 $z$에서 수렴하는 것은 짝 멱급수가 $u$에서 수렴할 때이고 두 합은 같다. 짝 멱급수의 계수는 $e_0 = e_1 = 0$, $k \ge 2$에서 $e_k = 1$이다. [[complex-series|복소 급수]]의 (4)를 $K = 1$로 등비급수 $\sum u^k$와 짝 멱급수에 쓰면
$$
\begin{aligned}
\sum_{k=0}^{\infty} e_k u^k &= \sum_{k=2}^{\infty} u^k \\
&= \frac{1}{1 - u} - 1 - u = \frac{u^2}{1 - u}
\end{aligned}
$$
이다. $u = z^{-1}$을 넣고 분모와 분자에 $z^2$을 곱하면 $u^2/(1 - u) = 1/(z^2 - z) = f(z)$이다. 따라서 이 로랑 급수는 $V$ 위에서 $f$로 수렴한다. $1 < R_2$이면 [[annulus|원환 영역]]의 (7)의 (i)에 의해 $\operatorname{ann}(0; 1, R_2) \subseteq V$이고, 그 위에서 로랑 급수는 $f$의 제한으로 수렴하므로 [[laurent-expansion|로랑 전개]]의 (2)의 둘째 문장에 의해 그 계수가 제한의 로랑 계수이다. ($1 \notin \operatorname{ann}(0; 1, R_2)$이므로 $f$의 제한이 정해진다.)

**(1)의 (iv).** $0 < r < 1$이면 (i)과 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (3)을 $R = 1$로 써서 $\int_{\gamma_{0,r}} f = 2\pi i \cdot (-1)$이고, (ii)와 같은 번호로 $\int_{\gamma_{1,r}} f = 2\pi i \cdot 1$이다. $1 < r$이면 $R_2 = r + 1$로 두고 (iii)을 쓴다. [[laurent-expansion|로랑 전개]]의 계수 공식에서 $k = 1$이면 $(z - a)^0 = 1$이므로 $\int_{\gamma_{0,r}} f = 2\pi i\, d_1 = 0$이다.

**(2).** [[derivative-of-complex-exponential|복소 지수함수의 도함수]]의 (3)에 의해 $z$에서의 값이 $\exp(2z)$인 함수 $E : \mathbb{C} \to \mathbb{C}$는 정함수이다. $f_0 = E|_{\mathbb{C} - \{0\}}$로 두면 [[complex-derivative|복소 미분]]의 (4)의 (i)에 의해 정칙함수이다. [[complex-exponential-function|복소 지수함수]]의 정의와 [[power-of-a-complex-number]]의 (3)의 (i)에 의해 모든 복소수 $z$에서 $E(z) = \sum_{k=0}^{\infty} (2z)^k/k! = \sum_{k=0}^{\infty} (2^k/k!)\, z^k$이다. 그래서 중심이 $0$이고 $c_k = 2^k/k!$, 모든 $d_k = 0$인 로랑 급수는 [[laurent-series|로랑 급수]]의 (2)에 의해 $\mathbb{C} - \{0\}$ 위에서 $f_0$으로 수렴하고, [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (6)에 의해 이것이 $f_0$의 $0$에서의 로랑 계수이다. $h$는 $z$에서의 값이 $(z - 0)^{-3} f_0(z)$인 함수이므로 같은 항목의 (4)에 의해 정칙함수이고, 그 (4)의 (ii)를 $n = 3$으로 쓰면
$$
\begin{aligned}
c'_k &= c_{k+3} = \frac{2^{k+3}}{(k + 3)!}, \\
d'_1 &= c_2 = \frac{2^2}{2!} = 2, \\
d'_2 &= c_1 = 2, \quad d'_3 = c_0 = 1
\end{aligned}
$$
이고 $k > 3$에서 $d'_k = d_{k-3} = 0$이다. 계승의 값 $0! = 1$은 [[factorial-from-zero]]의 정의이고, $1! = 1$, $2! = 2$는 그 (1)이다. 마지막 문장은 같은 항목의 (3)이다.
:::

## 예시와 반례

:::example[두 작은 원의 d₁ 과 큰 원의 d₁]
(1)의 (iv)의 세 값을 $2\pi i$로 나누면 $0$ 둘레의 작은 원에서 $-1$, $1$ 둘레의 작은 원에서 $1$, 두 점을 모두 둘러싼 원에서 $0$입니다. 이 예에서는 큰 원의 값이 두 작은 원의 값의 합 $(-1) + 1 = 0$과 같습니다. 수치로도 맞춰 볼 수 있습니다. 반지름 $2$인 원 위에서 $f$를 $\gamma_{0,2}$의 정의대로 $[0, 2\pi]$ 위의 적분으로 바꾸어 수치 적분하면 $0$에 가깝고, 반지름 $1/2$인 원 위에서는 $-2\pi i$에 가깝습니다.
:::

:::counterexample[바깥 영역의 급수의 d₁ 으로는 반지름 1/2 인 원 위의 적분을 얻지 못한다]
(1)의 (iii)의 로랑 급수는 $d_1 = 0$입니다. 그런데 반지름 $1/2$인 원 $\gamma_{0,1/2}$ 위의 적분은 (1)의 (iv)에 의해 $-2\pi i \ne 0$입니다. 이 원의 상은 $|z| = 1/2$이므로 $V$에도, 어떤 $\operatorname{ann}(0; 1, R_2)$에도 들지 않습니다. 계수 공식과 [[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (3)은 로랑 급수가 함수로 수렴하는 원환 영역 안의 원에 대한 것이고, 이 예처럼 그 밖의 원 위의 적분은 그 영역의 $d_1$의 $2\pi i$배와 다를 수 있습니다.
:::

## 확인 질문

:::check[(1)의 (ii)의 계수로 (z − 1)f(z) 의 1 에서의 로랑 계수를 구하면 무엇인가?]
[[laurent-expansion-on-punctured-disk|구멍 뚫린 원판 위의 로랑 전개]]의 (4)의 (i)을 $m = 1$로 씁니다. $c'_0 = d_1 = 1$이고 $k \ge 1$에서 $c'_k = c_{k-1} = (-1)^k$이며, 모든 자연수 $k$에서 $d'_k = d_{k+1} = 0$입니다. 실제로 $(z - 1)f(z) = 1/z$이고, (ii)의 증명의 $w = -(z - 1)$로 $1/z = 1/(1 - w) = \sum_{k=0}^{\infty} (-1)^k (z - 1)^k$이어서 맞습니다.
:::

:::check[(2)의 h 에 z² 을 곱한 함수를 γ₀,ᵣ 위에서 적분하면 무엇인가?]
$z^2 h(z) = \exp(2z)\, z^{-1}$입니다. 같은 항목의 (4)의 (i)을 $h$와 $m = 2$로 쓰면 그 함수의 $d'_1 = d_{1+2} = d_3 = 1$이므로, 같은 항목의 (3)에 의해 적분은 $2\pi i \cdot 1 = 2\pi i$입니다.
:::
