---
title: 로랑 급수
title_en: Laurent Series
aliases: [로랑급수, Laurent series, 멱급수 부분, 음의 거듭제곱 부분, 짝 멱급수]
kind: definition
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "중심 하나와 두 복소수열로 로랑 급수를 정의한다. 중심에서 거리의 0 이상인 거듭제곱의 멱급수 부분과 음의 거듭제곱 부분이 한 점에서 둘 다 수렴할 때만 로랑 급수가 그 점에서 수렴한다고 하고, 합은 두 합의 합으로 둔다. 음의 거듭제곱 부분을 중심과의 차의 역수에 대한 복소 멱급수로 읽는 짝 멱급수, 모든 음의 계수가 0 인 경우가 복소 멱급수와 같다는 것, 계수에 대한 선형성을 증명한다."
requires: [complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, convergence-of-complex-sequences, complex-series, absolute-convergence-of-complex-series, complex-power-series, radius-of-convergence-of-complex-power-series]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Laurent Series 절, 양쪽 급수와 Definition, source/sec_LaurentSeries.ptx:19–45, 그 뒤의 두 Example, 46–61, 수렴하는 곳의 문단, 63–100; 8장 연습문제 ex_8_1 의 둘째 문항, source/exercises-chap8.ptx:25–37, 400–410 의 연습문제, ex_laurentconvergenceradius, 529–546"
    checked: original
    note: "출처는 정수로 번호가 붙은 항 a_k 의 양쪽 급수를 Σ_{k≥0} a_k + Σ_{k≥1} a_{−k} 로 정하고, 이것이 수렴하는 것은 오른쪽의 두 급수가 수렴할 때라고 적는다(19–28줄). 절대수렴과 고른 수렴도 같은 식으로 정한다고 적는다. Definition(32–45줄)은 중심이 z₀ 인 로랑 급수를 Σ_{k∈ℤ} c_k (z − z₀)^k 꼴의 양쪽 급수로 정의한다. 이 항목은 정수로 번호가 붙은 열 대신 0 부터 번호가 붙은 열 (c_k)_{k≥0} 과 1 부터 번호가 붙은 열 (d_k)_{k≥1} 을 쓴다. 출처의 c_{−k} 가 이 항목의 d_k 이고, 수렴의 뜻은 출처와 같다. 출처의 두 번째 Example(54–61줄)은 모든 복소 멱급수가 k < 0 에서 c_k = 0 인 로랑 급수라고 적는다. 이 항목의 (2)와 같은 내용이다. 출처는 수렴하는 곳의 문단(78–88줄)에서 음의 거듭제곱 부분이 1/|z − z₀| < 1/R₁ 에서 수렴한다는 것을 멱급수의 수렴 반지름의 증명을 고쳐 보이라고 연습문제 ex_laurentconvergenceradius 로 넘긴다. (1)의 짝 멱급수는 음의 거듭제곱 부분을 1/(z − z₀) 의 복소 멱급수로 읽어 이 단계를 멱급수의 진술로 바로 넘기는 장치이다. 그 연습문제는 exercises-chap8.ptx:529–546 에 있다. 예시 '음의 거듭제곱 부분만 있는 로랑 급수'는 출처 연습문제 ex_8_1 의 둘째 문항(exercises-chap8.ptx:25–37: Σ_{k≥0} (1/(z − 3))^k 가 |z − 3| > 1 에서 절대수렴)과 400–410 의 연습문제(|z − 1| > 1 에서 (z − 1)/(z − 2) = Σ_{k≥0} (z − 1)^{−k})처럼 중심과의 차의 역수의 등비급수가 원 밖에서 수렴한다는 것을 쓰는 같은 발상이다."
  - ref: lebl-guide-complex-analysis
    loc: "4.4절 Laurent series, Theorem 4.4.2 뒤의 문단 (p.104), Theorem 4.4.2 의 증명 뒤 문단 (p.107)과 연습문제 4.4.3 (p.108)"
    checked: original
    note: "출처는 Theorem 4.4.2 뒤의 문단(p.104)에서 양쪽 급수 Σ_{n=−∞}^{∞} a_n 의 수렴이 Σ_{n=N}^{−1} 과 Σ_{n=0}^{M} 의 두 극한을 따로 잡는 것이라고 적고, 로랑 급수를 Σ_{n≥0} c_n (z − p)^n 과 Σ_{n≥1} c_{−n} (1/(z − p))^n 의 둘로 나누어 'behaves like two power series: one in z − p and one in 1/(z − p)' 라고 적는다. 이 항목의 정의와 (1)의 짝 멱급수가 이것이다. Theorem 4.4.2 의 증명 뒤 문단(p.107)은 음의 n 의 c_n 이 모두 0 이면 로랑 급수가 멱급수라고 적는다((2)). 연습문제 4.4.3(p.108)은 두 정칙함수의 로랑 계수가 a_n, b_n 이면 αf + βg 의 로랑 계수가 αa_n + βb_n 이라는 것을 보이게 한다. (3)은 같은 선형성을 한 점에서의 로랑 급수에 대해 진술한 것이다. 예시 '음의 거듭제곱 부분만 있는 로랑 급수'는 같은 쪽(p.107)의 앞 문단이 1/(1 − z) 를 ann(0; 1, ∞) 에서 −Σ_{n≤−1} z^n 으로 전개할 때처럼 등비급수를 중심과의 차의 역수의 거듭제곱으로 쓰는 계산이다. 예시 '대칭 부분합은 수렴하지만 로랑 급수는 발산하는 예'는 출처가 p.104 에서 두 극한을 따로(independently) 잡는다고 적는 점을 보이는 예이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 거듭제곱(음의 정수 지수는 $0$이 아닌 복소수에만)은 [[power-of-a-complex-number]]의 것이다. 복소수열과 0부터 번호가 붙은 복소수열 $(c_k)_{k \ge 0}$은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 것이고, 복소 급수의 수렴, 발산, 합 $\sum_{k=m}^{\infty}$는 [[complex-series|복소 급수]], 절대수렴은 [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 것이다. 복소 멱급수, 그 $z$에서의 항, 수렴·발산·절대수렴과 합, 집합 $A$, 수렴 반지름은 [[complex-power-series|복소 멱급수]]의 것이다.

**로랑 급수.** 복소수 $a$, 0부터 번호가 붙은 복소수열 $(c_k)_{k \ge 0}$, 복소수열 $(d_k)_{k \ge 1}$의 세 쌍을 **중심**이 $a$이고 **계수**가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$인 **로랑 급수**(Laurent series)라 한다. $c_k$는 $(z - a)^k$의, $d_k$는 $(z - a)^{-k}$의 계수로 쓰인다.

- 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$인 복소 멱급수를 로랑 급수의 **멱급수 부분**이라 한다.
- $a$가 아닌 복소수 $z$에서 $z - a \ne 0$이므로, $k$번째 항이 $d_k (z - a)^{-k}$인 복소수열이 있다. 이것을 $z$에서의 **음의 거듭제곱 부분**의 항이라 한다. 음의 거듭제곱 부분이 **$z$에서 수렴한다**(발산한다, 절대수렴한다)는 것은 정확히 이 복소수열의 급수가 수렴할(발산할, 절대수렴할) 때이다.
- 로랑 급수가 **$z$에서 수렴한다**는 것은 정확히 $z \ne a$이고 멱급수 부분과 음의 거듭제곱 부분이 모두 $z$에서 수렴할 때이다. 이때
  $$
  \sum_{k=0}^{\infty} c_k (z - a)^k + \sum_{k=1}^{\infty} d_k (z - a)^{-k}
  $$
  을 **$z$에서의 로랑 급수의 합**이라 한다. $z \ne a$이고 로랑 급수가 $z$에서 수렴하지 않으면 **$z$에서 발산한다**고 한다. 로랑 급수가 **$z$에서 절대수렴한다**는 것은 정확히 $z \ne a$이고 두 부분이 모두 $z$에서 절대수렴할 때이다. 중심 $a$에서는 로랑 급수의 수렴과 발산을 말하지 않는다.
- $E$가 $\mathbb{C} - \{a\}$의 부분집합이고 로랑 급수가 $E$의 모든 점에서 수렴하면, $z \in E$에서의 값이 $z$에서의 로랑 급수의 합인 함수 $E \to \mathbb{C}$를 로랑 급수가 $E$ 위에 **나타내는 함수**라 한다. 함수 $f : E \to \mathbb{C}$에 대하여 "로랑 급수가 $E$ 위에서 $f$로 수렴한다"는 것은 정확히 로랑 급수가 $E$의 모든 점에서 수렴하고 $E$의 모든 점 $z$에서 그 합이 $f(z)$일 때이다.

양쪽의 부분합을 같은 길이로 잘라 극한을 잡는 대칭 부분합의 수렴과는 뜻이 다르다(아래 예시). 로랑 급수에는 기호 $\sum_{k=-\infty}^{\infty}$를 쓰지 않는다.

**짝 멱급수.** $e_0 = 0$이고 모든 자연수 $k$에서 $e_k = d_k$인 0부터 번호가 붙은 복소수열 $(e_k)_{k \ge 0}$을 계수로 하고 중심이 $0$인 복소 멱급수를 로랑 급수의 **짝 멱급수**라 한다.

다음이 성립한다. 아래에서 "로랑 급수"는 중심이 $a$이고 계수가 $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$인 로랑 급수이고, $z$는 $a$가 아닌 복소수이며 $u = (z - a)^{-1}$이다.

1. (짝 멱급수) 모든 자연수 $k$에서 $d_k (z - a)^{-k} = d_k u^k$이고
   $$
   \begin{aligned}
   &|d_k (z - a)^{-k}| \\
   &\quad = |d_k|\,\bigl(|z - a|^{-1}\bigr)^k
   \end{aligned}
   $$
   이다. 음의 거듭제곱 부분이 $z$에서 수렴하는 것은 정확히 짝 멱급수가 $u$에서 수렴할 때이고, 이때
   $$
   \sum_{k=1}^{\infty} d_k (z - a)^{-k} = \sum_{k=0}^{\infty} e_k u^k
   $$
   이다. 음의 거듭제곱 부분이 $z$에서 절대수렴하는 것은 정확히 짝 멱급수가 $u$에서 절대수렴할 때이다.
2. (복소 멱급수인 경우) 모든 자연수 $k$에서 $d_k = 0$이면, 음의 거듭제곱 부분은 $z$에서 절대수렴하고 합이 $0$이다. 따라서 로랑 급수가 $z$에서 수렴하는 것은 정확히 멱급수 부분이 $z$에서 수렴할 때이고, 이때 $z$에서의 로랑 급수의 합은 $\sum_{k=0}^{\infty} c_k (z - a)^k$이다. 절대수렴도 같다.
3. (선형성) $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$을 계수로 하고 중심이 $a$인 로랑 급수가 하나 더 있고 $\lambda$가 복소수라 하자. 두 로랑 급수가 모두 $z$에서 수렴하면, 중심이 $a$이고 계수가 $(\lambda c_k + c'_k)_{k \ge 0}$, $(\lambda d_k + d'_k)_{k \ge 1}$인 로랑 급수도 $z$에서 수렴하고, 그 합은 첫째 로랑 급수의 $z$에서의 합의 $\lambda$배에 둘째 로랑 급수의 $z$에서의 합을 더한 것이다.
:::

:::english
**Laurent series.** A triple consisting of a complex number $a$, a complex sequence $(c_k)_{k \ge 0}$ indexed from zero and a complex sequence $(d_k)_{k \ge 1}$ is called a **Laurent series** with **center** $a$ and **coefficients** $(c_k)_{k \ge 0}$, $(d_k)_{k \ge 1}$; $c_k$ serves as the coefficient of $(z - a)^k$ and $d_k$ as that of $(z - a)^{-k}$.

- The complex power series with center $a$ and coefficients $(c_k)_{k \ge 0}$ is the **power series part**.
- For $z \ne a$, the complex sequence with $k$th term $d_k (z - a)^{-k}$ gives the terms of the **negative power part** at $z$; the negative power part converges (diverges, converges absolutely) at $z$ exactly when the series of this sequence does.
- The Laurent series **converges at $z$** exactly when $z \ne a$ and both parts converge at $z$; then $\sum_{k=0}^{\infty} c_k (z - a)^k + \sum_{k=1}^{\infty} d_k (z - a)^{-k}$ is its sum at $z$. It diverges at $z \ne a$ otherwise, and converges absolutely at $z$ when $z \ne a$ and both parts converge absolutely. Nothing is said about convergence at the center.
- If it converges at every point of $E \subseteq \mathbb{C} - \{a\}$, the function on $E$ given by the sums is the function it **represents** on $E$; "the Laurent series converges to $f$ on $E$" means it converges at every point of $E$ with sum $f(z)$.

This differs from convergence of symmetric partial sums (see the example). The symbol $\sum_{k=-\infty}^{\infty}$ is not used.

**Companion power series.** The complex power series with center $0$ and coefficients $(e_k)_{k \ge 0}$, where $e_0 = 0$ and $e_k = d_k$ for $k \ge 1$, is the **companion power series**.

Let $z \ne a$ and $u = (z - a)^{-1}$.

1. (Companion power series) $d_k (z - a)^{-k} = d_k u^k$ and $|d_k (z - a)^{-k}| = |d_k|\,(|z - a|^{-1})^k$ for every $k \ge 1$. The negative power part converges at $z$ exactly when the companion power series converges at $u$, and then $\sum_{k=1}^{\infty} d_k (z - a)^{-k} = \sum_{k=0}^{\infty} e_k u^k$. The same holds for absolute convergence.
2. (The case of a complex power series) If $d_k = 0$ for all $k$, the negative power part converges absolutely at $z$ with sum $0$. Hence the Laurent series converges at $z$ exactly when the power series part does, and the sums agree; likewise for absolute convergence.
3. (Linearity) Given a second Laurent series with center $a$ and coefficients $(c'_k)_{k \ge 0}$, $(d'_k)_{k \ge 1}$ and a complex number $\lambda$, if both converge at $z$, then the Laurent series with center $a$ and coefficients $(\lambda c_k + c'_k)_{k \ge 0}$, $(\lambda d_k + d'_k)_{k \ge 1}$ converges at $z$, and its sum is $\lambda$ times the sum of the first plus the sum of the second.
:::

## 직관

$\exp(1/z)$처럼 한 점에서만 정칙이 아닌 함수는 그 점을 중심으로 하는 복소 멱급수로 나타낼 수 없습니다. 복소 멱급수가 나타내는 함수는 중심에서도 정의되고 정칙이기 때문입니다. 그래서 $z - a$의 $0$ 이상인 거듭제곱뿐 아니라 음의 거듭제곱 $(z - a)^{-1}, (z - a)^{-2}, \dots$도 쓰는 급수가 필요해집니다. 이것이 로랑 급수입니다.

로랑 급수는 두 급수를 나란히 둔 것입니다. 멱급수 부분은 이미 아는 복소 멱급수이고, 음의 거듭제곱 부분은 $u = (z - a)^{-1}$로 바꾸면 $u$의 복소 멱급수가 됩니다. 첫째 계수를 $0$으로 둔 그 멱급수가 짝 멱급수입니다. 그래서 두 부분 모두에 복소 멱급수에 대해 아는 것을 그대로 쓸 수 있고, 수렴하는 곳도 두 부분에서 따로 정해집니다. 멱급수 부분은 한 점에서 수렴하면 그보다 중심에 가까운 모든 점에서 절대수렴하고, 음의 거듭제곱 부분은 한 점에서 수렴하면 그보다 중심에서 먼 모든 점에서 절대수렴합니다(짝 멱급수에서는 $|u|$가 작아지는 쪽입니다).

로랑 급수가 수렴한다는 것은 두 부분이 각각 수렴한다는 뜻입니다. 두 부분의 부분합을 같은 길이로 잘라 함께 더한 수열이 수렴하는 것보다 강한 요구입니다. 한쪽의 발산을 다른 쪽이 지워 주는 일을 허락하지 않으므로, 로랑 급수의 합은 두 부분의 합으로 하나로 정해지고 두 부분을 따로 다룰 수 있습니다.

## 증명

:::idea
(1)은 거듭제곱의 지수법칙으로 항을 맞춘 뒤, 짝 멱급수의 첫째 항 $0$을 떼어 내는 복소 급수의 꼬리 쪼개기를 쓴다. (2)는 항이 모두 $0$인 급수가 수렴한다는 것이고, (3)은 두 부분 각각에 복소 급수의 선형성을 쓴다.
:::

:::hint
(1)에서 짝 멱급수의 $u$에서의 항은 $k = 0$에서 $e_0 u^0 = 0$이고 $k \ge 1$에서 $d_k u^k$이다. [[complex-series|복소 급수]]의 (4)의 마지막 문장을 써 보라.
:::

:::proof
**1의 증명.** $z - a \ne 0$이므로 [[power-of-a-complex-number|복소수의 거듭제곱]]의 (3)의 (ii)에 의해 자연수 $k$에서 $(z - a)^{-k} = \bigl((z - a)^{-1}\bigr)^k = u^k$이고, 따라서 $d_k (z - a)^{-k} = d_k u^k$이다. 같은 항목의 (4)에 의해 $|u^k| = |u|^k$이고, $|z - a|\,|u| = |(z - a)u| = 1$이므로 $|u| = |z - a|^{-1}$이다. 따라서 $|d_k (z - a)^{-k}| = |d_k|\,(|z - a|^{-1})^k$이다.

짝 멱급수의 $u$에서의 항을 $t_k = e_k u^k$($k \ge 0$)라 하면 $t_0 = 0 \cdot u^0 = 0$이고, 자연수 $k$에서 $t_k = d_k u^k = d_k (z - a)^{-k}$이다. 따라서 $(t_k)_{k \ge 1}$은 $z$에서의 음의 거듭제곱 부분의 항과 같은 복소수열이다. [[complex-series|복소 급수]]의 (4)의 마지막 문장에 의해 $(t_k)_{k \ge 0}$의 급수가 수렴하는 것은 정확히 $(t_k)_{k \ge 1}$의 급수가 수렴할 때이고, 이때
$$
\begin{aligned}
\sum_{k=0}^{\infty} t_k &= t_0 + \sum_{k=1}^{\infty} t_k \\
&= \sum_{k=1}^{\infty} d_k (z - a)^{-k}
\end{aligned}
$$
이다. 왼쪽은 $\sum_{k=0}^{\infty} e_k u^k$이다. 절대수렴은 실수 항 $|t_k|$의 급수의 수렴이고([[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 정의), [[complex-series|복소 급수]]의 (3)에 의해 그것은 복소수 $\iota(|t_k|)$의 급수의 수렴과 같다. $\iota(|t_0|) = 0$이므로 같은 꼬리 쪼개기를 $\iota(|t_k|)$에 쓰면, $k \ge 0$에서 정해진 항 $|t_k|$의 급수가 수렴하는 것은 정확히 $k \ge 1$에서 정해진 항 $|t_k|$의 급수가 수렴할 때이다. 따라서 두 절대수렴이 같다.

**2의 증명.** 모든 자연수 $k$에서 $d_k (z - a)^{-k} = 0 \cdot (z - a)^{-k} = 0$이다. [[complex-series|복소 급수]]의 (3)의 마지막 문장에 의해 모든 항이 $0$인 급수는 수렴하고 합이 $0$이며, 항의 절댓값도 모두 $0$이므로 절대수렴한다. 따라서 로랑 급수의 정의에서 "두 부분이 모두 $z$에서 수렴한다"는 "멱급수 부분이 $z$에서 수렴한다"와 같고, 합은 $\sum_{k=0}^{\infty} c_k (z - a)^k + 0$이다. 절대수렴도 같은 까닭으로 같다.

**3의 증명.** 두 멱급수 부분이 $z$에서 수렴하므로, 항 $c_k (z - a)^k$의 급수와 항 $c'_k (z - a)^k$의 급수가 수렴한다. [[complex-series|복소 급수]]의 (5)에 의해 항 $\lambda c_k (z - a)^k + c'_k (z - a)^k = (\lambda c_k + c'_k)(z - a)^k$의 급수도 수렴하고 그 합은 $\lambda \sum_{k=0}^{\infty} c_k (z - a)^k + \sum_{k=0}^{\infty} c'_k (z - a)^k$이다. 음의 거듭제곱 부분에서도 같은 까닭으로 항 $(\lambda d_k + d'_k)(z - a)^{-k}$의 급수가 수렴하고 합이 $\lambda \sum_{k=1}^{\infty} d_k (z - a)^{-k} + \sum_{k=1}^{\infty} d'_k (z - a)^{-k}$이다. 따라서 새 로랑 급수는 $z$에서 수렴하고, 두 합을 더해 정리하면 그 합은 첫째 로랑 급수의 합의 $\lambda$배와 둘째 로랑 급수의 합의 합이다. $\blacksquare$
:::

## 예시와 반례

:::example[음의 거듭제곱 부분만 있는 로랑 급수]
중심 $0$, 모든 $k \ge 0$에서 $c_k = 0$, 모든 자연수 $k$에서 $d_k = 2^k$인 로랑 급수를 봅시다. $z \ne 0$에서 멱급수 부분은 (2)의 경우처럼 항이 모두 $0$이므로 수렴하고 합이 $0$입니다. (1)에 의해 음의 거듭제곱 부분의 항은 $2^k z^{-k} = (2/z)^k$입니다. [[absolute-convergence-of-complex-series|복소 급수의 절대수렴]]의 (6)에 의해 $|2/z| < 1$, 곧 $2 < |z|$이면 $0$부터의 등비급수 $\sum_{k=0}^{\infty} (2/z)^k$는 $1/(1 - 2/z) = z/(z - 2)$로 수렴하고, 첫째 항 $1$을 떼면
$$
\sum_{k=1}^{\infty} 2^k z^{-k} = \frac{z}{z - 2} - 1 = \frac{2}{z - 2}
$$
입니다. $0 < |z| \le 2$이면 같은 항목의 (6)의 (ii)에 의해 항 $(2/z)^k$의 절댓값이 모두 $1$ 이상이므로 항이 $0$으로 수렴하지 않고, [[complex-series|복소 급수]]의 (7)에 의해 음의 거듭제곱 부분은 발산합니다. 따라서 이 로랑 급수는 집합 $\{z \in \mathbb{C} : 2 < |z|\}$ 위에서 값이 $2/(z - 2)$인 함수로 수렴하고, $0 < |z| \le 2$인 점에서는 발산합니다. 이 로랑 급수의 짝 멱급수는 계수가 $0, 2, 4, 8, \dots$인 중심 $0$의 복소 멱급수이고, 그 수렴 반지름은 $1/2$입니다. $|u| < 1/2$인 것과 $|z| > 2$인 것이 같습니다.
:::

:::example[대칭 부분합은 수렴하지만 로랑 급수는 발산하는 예]
중심 $0$, 모든 $k \ge 0$에서 $c_k = 1$, 모든 자연수 $k$에서 $d_k = -1$인 로랑 급수를 봅시다. 멱급수 부분은 등비급수 $\sum_{k=0}^{\infty} z^k$이므로 $|z| < 1$에서만 수렴합니다. 음의 거듭제곱 부분의 항은 $-z^{-k} = -(1/z)^k$이므로, 앞의 예와 같은 까닭으로 $|1/z| < 1$, 곧 $|z| > 1$에서만 수렴합니다. 두 조건을 함께 만족하는 $z$는 없으므로, 이 로랑 급수는 $0$이 아닌 모든 복소수에서 발산합니다.

그런데 $z = 1$에서 두 부분의 부분합을 같은 길이로 잘라 더하면, 자연수 $N$에서
$$
\begin{aligned}
\sum_{k=0}^{N} 1 + \sum_{k=1}^{N} (-1) &= (N + 1) - N \\
&= 1
\end{aligned}
$$
이므로 이 수열은 $1$로 수렴합니다. 푸리에 급수 강의의 부분합처럼 양쪽을 같은 길이로 자르는 대칭 부분합의 극한은 있지만, 로랑 급수로서는 $z = 1$에서 발산합니다. 로랑 급수의 수렴은 두 부분이 따로 수렴하는 것이므로 이 둘은 다른 뜻입니다.
:::

:::counterexample[계수가 같아도 중심이 다르면 다른 로랑 급수이다]
계수가 모두 $c_k = 0$, $d_1 = 1$, $k \ge 2$에서 $d_k = 0$인 로랑 급수는 중심이 $0$이면 $z \ne 0$에서 합이 $z^{-1}$이고, 중심이 $1$이면 $z \ne 1$에서 합이 $(z - 1)^{-1}$입니다. $z = 2$에서 두 합은 $1/2$와 $1$로 다릅니다. 로랑 급수는 계수만이 아니라 중심까지 포함한 세 쌍이므로, 계수를 말할 때 중심을 함께 정해야 합니다.
:::

## 확인 질문

:::check[모든 계수가 0 인 로랑 급수는 어디서 수렴하는가?]
(2)에 의해 음의 거듭제곱 부분은 $a$가 아닌 모든 점에서 합 $0$으로 수렴하고, 멱급수 부분도 항이 모두 $0$이므로 모든 점에서 합 $0$으로 수렴합니다. 따라서 이 로랑 급수는 $\mathbb{C} - \{a\}$의 모든 점에서 수렴하고 합이 $0$입니다. 중심 $a$에서는 수렴을 말하지 않습니다.
:::

:::check[d₁ = 1 이고 나머지 계수가 모두 0 인 중심 a 의 로랑 급수의 짝 멱급수는 무엇인가?]
짝 멱급수의 계수는 $e_0 = 0$, $e_1 = d_1 = 1$이고 $k \ge 2$에서 $e_k = 0$이므로, 짝 멱급수의 $u$에서의 합은 $u$입니다. (1)에 의해 $z \ne a$에서 음의 거듭제곱 부분의 합은 $u = (z - a)^{-1}$이고, 로랑 급수는 $\mathbb{C} - \{a\}$의 모든 점에서 합 $(z - a)^{-1}$로 수렴합니다.
:::
