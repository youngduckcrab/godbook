---
written_by: Claude
status: reviewed
sources:
  - ref: cohen-introduction-modular-forms
    loc: "3.10절 Derivatives of Modular Forms, Exercise 3.39 의 1, p.29 (두 형식의 미분으로 만드는 첨점 형식)"
  - ref: cohen-introduction-modular-forms
    loc: "3.6절 The Ramanujan Delta Function, Exercise 3.20 의 1과 3, p.20 (τ 의 값을 5 와 7 로 나눈 나머지)"
  - ref: stein-modular-forms
    loc: "2.3절 The Miller Basis, Lemma 2.20, p.20; Remark 2.21, p.21 (처음 계수가 정수인 형식)"
added: 2026-12-23
---

:::exercise[q 의 계수가 0 인 무게 16 의 형식]
$f \in \mathbf{M}_{16}$이고 $f(\infty) = 1$이며 $f$의 $q$의 계수가 $0$이라 하자.

1. 이런 $f$가 하나뿐임을 보이고, $f$를 $\mathbf{E}_4$와 $\mathbf{\Delta}$로 나타내어라.
2. $f$의 $q^2$의 계수를 구하여라.
:::

:::solution
1. [[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (4)에 의해 $\dim_{\mathbb{C}} \mathbf{M}_{16} = 2$이다. [[first-coefficients-determine-modular-form|처음 몇 계수가 모듈러 형식을 정한다]]의 (5)에 의해 상수항이 $1$이고 $q$의 계수가 $0$인 원소는 꼭 하나 있다. $\mathbf{E}_4^4$과 $\mathbf{\Delta}\mathbf{E}_4$는 $\mathbf{M}_{16}$의 원소이다. $\mathbf{E}_4^4$의 상수항은 $1$, $q$의 계수는 $4 \cdot 240 = 960$이고, $\mathbf{\Delta}\mathbf{E}_4$의 상수항은 $0$, $q$의 계수는 $1$이다. 따라서
   $$
   f = \mathbf{E}_4^4 - 960\,\mathbf{\Delta}\mathbf{E}_4
   $$
   이다.
2. [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)에 의해 $\mathbf{E}_4^4 = \mathbf{E}_8^2$이다. $\mathbf{E}_8$의 처음 계수는 $1$, $480$, $61920$이므로([[eisenstein-series-examples|아이젠슈타인 급수의 예]]의 (1)) $\mathbf{E}_8^2$의 $q^2$의 계수는
   $$
   2 \cdot 61920 + 480^2 = 354240
   $$
   이다. $\boldsymbol{\tau}(2) = -24$이므로 $\mathbf{\Delta}\mathbf{E}_4$의 $q^2$의 계수는 $-24 + 240 = 216$이다. 구하는 계수는
   $$
   354240 - 960 \cdot 216 = 146880
   $$
   이다.
:::

:::exercise[무게의 나머지와 공통인 인수]
$k$를 정수라 하자.

1. $k \equiv 2 \pmod 4$이면 모든 $f \in \mathbf{M}_k$에 대하여 $f = \mathbf{E}_6\,g$인 $g \in \mathbf{M}_{k-6}$이 있음을 보여라.
2. $k \equiv 2 \pmod{12}$이면 모든 $f \in \mathbf{M}_k$에 대하여 $f = \mathbf{E}_{14}\,g$인 $g \in \mathbf{M}_{k-14}$가 있음을 보여라.
3. $k$가 $12$의 배수인 자연수라 하자. $0$이 아닌 정수 $l$과 $h \in \mathbf{M}_l$이 있어 모든 $f \in \mathbf{M}_k$를 $f = hg$($g \in \mathbf{M}_{k-l}$) 꼴로 쓸 수 있는 일은 없음을 보여라.
:::

:::solution
$\mathbf{M}_k = \{0\}$이면 $g$를 영함수로 잡으면 되므로, 1번과 2번에서는 $\mathbf{M}_k \ne \{0\}$이라 하자. 그러면 $k$는 $0$ 이상인 짝수이다([[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (1)). [[e4-e6-generate-modular-forms|E₄ 와 E₆ 이 만드는 기저]]의 (2)에 의해 $f$는 $4a + 6b = k$인 쌍 $(a, b)$에 대한 $\mathbf{E}_4^a\mathbf{E}_6^b$의 상수배의 합이다.

1. $4a + 6b = k \equiv 2 \pmod 4$이면 $6b \equiv 2 \pmod 4$이므로 $b$는 홀수이고 $b \ge 1$이다. 모든 항에서 $\mathbf{E}_6$을 하나씩 묶어 내면 $f = \mathbf{E}_6\,g$이고, $g$는 $\mathbf{E}_4^a\mathbf{E}_6^{b-1}$의 상수배의 합이다. 각 항의 무게는 $k - 6$이므로 $g \in \mathbf{M}_{k-6}$이다.
2. $k \equiv 2 \pmod 4$이므로 1번처럼 $b \ge 1$이다. 또 $4a + 6b \equiv a \pmod 3$이고 $k \equiv 2 \pmod 3$이므로 $a \equiv 2 \pmod 3$, 따라서 $a \ge 2$이다. 모든 항에서 $\mathbf{E}_4^2\mathbf{E}_6$을 묶어 낼 수 있고, [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (6)에 의해 $\mathbf{E}_4^2\mathbf{E}_6 = \mathbf{E}_{14}$이다. 남는 인수는 $\mathbf{M}_{k-14}$의 원소이다.
3. 그런 $l$과 $h$가 있다고 하고 $m = k/12$라 하자. $\mathbf{\Delta}^m = hg_1$인 $g_1$이 있고 $\mathbf{\Delta}^m$의 값은 모두 $0$이 아니므로([[discriminant-is-a-cusp-form|Δ 는 무게 12 인 첨점 형식]]의 (4)) $h$의 값도 모두 $0$이 아니다. 특히 $h$는 영함수가 아니고, $l \ne 0$이므로 작은 무게의 모듈러 형식의 (1)에 의해 $l > 0$이다. 또 $\mathbf{E}_4^{3m} = hg_2$인 $g_2$가 있으므로 상수항을 견주면 $1 = h(\infty)\,g_2(\infty)$이고, 따라서 $h(\infty) \ne 0$이다.

   $\mathbf{\Delta}^l$과 $h^{12}$은 둘 다 $\mathbf{M}_{12l}$의 원소이고, $h^{12}$의 값은 모두 $0$이 아니며
   $$
   \operatorname{ord}_\infty(h^{12}) = 0 < l = \operatorname{ord}_\infty(\mathbf{\Delta}^l)
   $$
   이다. [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (4)의 (ii)에 의해 $\mathbf{\Delta}^l/h^{12} \in \mathbf{S}_0$이다. $\mathbf{S}_0$의 원소는 영함수뿐인데([[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (1)) $\mathbf{\Delta}^l/h^{12}$은 영함수가 아니므로 모순이다.
:::

:::exercise[미분하면 E₂ 의 상수배가 곱해지는 형식]
$k$가 정수이고 $f \in \mathbf{M}_k$가 영함수가 아니라 하자. 다음 두 조건이 같은 말임을 보여라.

- (가) $\mathbf{D}f = \frac{k}{12}\,\mathbf{E}_2 f$이다.
- (나) $0$ 이상인 정수 $m$과 $0$이 아닌 복소수 $c$가 있어 $k = 12m$이고 $f = c\,\mathbf{\Delta}^m$이다.
:::

:::solution
**(나)이면 (가)이다.** 모든 $m \ge 0$에서 $\mathbf{D}(\mathbf{\Delta}^m) = m\,\mathbf{E}_2\mathbf{\Delta}^m$임을 귀납으로 보인다. $m = 0$이면 양변이 $0$이다. $m$에서 성립하면 [[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (i)과 $\mathbf{D}\mathbf{\Delta} = \mathbf{E}_2\mathbf{\Delta}$([[modular-discriminant|모듈러 판별식]]의 (3))에 의해
$$
\begin{aligned}
&\mathbf{D}(\mathbf{\Delta}^m\mathbf{\Delta}) \\
&\quad = m\,\mathbf{E}_2\mathbf{\Delta}^m\mathbf{\Delta} + \mathbf{\Delta}^m\mathbf{E}_2\mathbf{\Delta} \\
&\quad = (m + 1)\,\mathbf{E}_2\mathbf{\Delta}^{m+1}
\end{aligned}
$$
이다. $k = 12m$이면 $m = \frac{k}{12}$이므로 $f = c\,\mathbf{\Delta}^m$은 (가)를 만족한다.

**(가)이면 (나)이다.** $m = \operatorname{ord}_\infty(f)$라 하고 $f$의 $q^m$의 계수를 $a_m$이라 하면 $a_m \ne 0$이다. $m$보다 작은 번호의 계수는 $0$이므로 $\mathbf{E}_2 f$의 $q^m$의 계수는 $\mathbf{E}_2(\infty)\,a_m = a_m$이고, $\mathbf{D}f$의 $q^m$의 계수는 $m a_m$이다. (가)에서 $m a_m = \frac{k}{12}a_m$이므로 $k = 12m$이고 $m \ge 0$이다. 이제 $f$와 $\mathbf{\Delta}^m$은 둘 다 $\mathbf{M}_{12m}$의 원소이고 $\infty$에서의 차수가 $m$으로 같으며 $\mathbf{\Delta}^m$의 값은 모두 $0$이 아니다. [[weight-zero-modular-forms-are-constant|무게 0 인 모듈러 형식은 상수]]의 (4)에 의해 $f = c\,\mathbf{\Delta}^m$인 복소수 $c$가 있고, $f$가 영함수가 아니므로 $c \ne 0$이다.

[[ramanujan-differential-identities|라마누잔의 미분 항등식]]의 (1)은 $\mathbf{D}f - \frac{k}{12}\mathbf{E}_2 f$가 무게 $k + 2$인 모듈러 형식임을 말한다. 이 문제는 그것이 영함수가 되는 $f$를 모두 구한 것이다. $m = 0$이면 $f$는 $0$이 아닌 상수함수이다.
:::

:::exercise[두 형식의 미분으로 만드는 첨점 형식]
$k$, $l$이 정수이고 $f \in \mathbf{M}_k$, $g \in \mathbf{M}_l$이라 하자.

1. $k f\,\mathbf{D}g - l\,g\,\mathbf{D}f \in \mathbf{S}_{k+l+2}$임을 보여라.
2. $4\,\mathbf{E}_4\,\mathbf{D}\mathbf{E}_{10} - 10\,\mathbf{E}_{10}\,\mathbf{D}\mathbf{E}_4$를 $\mathbf{\Delta}$와 $\mathbf{E}_4$로 나타내어라.
:::

:::solution
1. [[ramanujan-differential-identities|라마누잔의 미분 항등식]]의 (1)에 의해
   $$
   \begin{aligned}
   f_1 &= \mathbf{D}f - \frac{k}{12}\,\mathbf{E}_2 f, \\
   g_1 &= \mathbf{D}g - \frac{l}{12}\,\mathbf{E}_2 g
   \end{aligned}
   $$
   는 차례로 $\mathbf{M}_{k+2}$, $\mathbf{M}_{l+2}$의 원소이다. $k f g_1 - l g f_1$에서 $\mathbf{E}_2 fg$가 든 두 항은 $-\frac{kl}{12} + \frac{lk}{12} = 0$으로 지워지므로
   $$
   k f\,\mathbf{D}g - l\,g\,\mathbf{D}f = k f g_1 - l\,g f_1
   $$
   이다. [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (1)과 (2)에 의해 오른쪽은 $\mathbf{M}_{k+l+2}$의 원소이다. $\mathbf{D}f$와 $\mathbf{D}g$의 상수항은 $0$이므로([[operations-on-q-expansions|q-전개의 계산과 ∞ 에서의 차수]]의 (2)의 (ii)) 왼쪽의 상수항도 $0$이다.
2. 1번에 의해 이 함수는 $\mathbf{S}_{16}$의 원소이고, [[dimension-of-spaces-of-modular-forms|모듈러 형식의 공간의 차원]]의 (5)의 (ii)에 의해 $c\,\mathbf{\Delta}\mathbf{E}_4$ 꼴이다. $\mathbf{\Delta}\mathbf{E}_4$의 $q$의 계수가 $1$이므로 $c$는 이 함수의 $q$의 계수이다. $\mathbf{D}\mathbf{E}_{10}$과 $\mathbf{D}\mathbf{E}_4$의 $q$의 계수가 $-264$와 $240$이므로
   $$
   \begin{aligned}
   c &= 4 \cdot (-264) - 10 \cdot 240 \\
   &= -3456
   \end{aligned}
   $$
   이고, 구하는 식은 $-3456\,\mathbf{\Delta}\mathbf{E}_4$이다.

두 형식의 도함수는 따로 보면 모듈러 형식이 아니어도, 알맞은 상수를 곱해 빼면 어긋나는 항이 지워진다.
:::

:::exercise[σ₁ 과 σ₇ 이 섞인 합]
모든 자연수 $n$에서
$$
\begin{aligned}
&480 \sum_{m=1}^{n-1} \sigma_1(m)\,\sigma_7(n - m) \\
&\quad = 11\,\sigma_9(n) \\
&\qquad - (30n - 20)\,\sigma_7(n) \\
&\qquad - \sigma_1(n)
\end{aligned}
$$
임을 보여라. $n = 1$과 $n = 2$에서 양변의 값을 확인하여라.
:::

:::solution
[[ramanujan-differential-identities|라마누잔의 미분 항등식]]의 (1)에 $k = 8$, $f = \mathbf{E}_8$을 넣으면 $\mathbf{D}\mathbf{E}_8 - \frac{2}{3}\mathbf{E}_2\mathbf{E}_8$은 상수항이 $-\frac{2}{3}$인 $\mathbf{M}_{10}$의 원소이다. [[modular-forms-of-small-weight|작은 무게의 모듈러 형식]]의 (3)에 의해 이것은 $-\frac{2}{3}\mathbf{E}_{10}$이므로
$$
3\,\mathbf{D}\mathbf{E}_8 = 2\,(\mathbf{E}_2\mathbf{E}_8 - \mathbf{E}_{10})
$$
이다. $n \ge 1$에서 $q^n$의 계수를 견준다. $\mathbf{E}_2$, $\mathbf{E}_8$, $\mathbf{E}_{10}$의 $q^n$의 계수는 차례로 $-24\sigma_1(n)$, $480\sigma_7(n)$, $-264\sigma_9(n)$이다. 문제의 왼쪽에 있는 합을 $W$라 하면
$$
\begin{aligned}
&1440\,n\,\sigma_7(n) \\
&\quad = 2\bigl(480\,\sigma_7(n) - 24\,\sigma_1(n) \\
&\qquad\quad - 11520\,W + 264\,\sigma_9(n)\bigr)
\end{aligned}
$$
이다. 양변을 $48$로 나누면
$$
\begin{aligned}
30n\,\sigma_7(n) &= 20\,\sigma_7(n) - \sigma_1(n) \\
&\quad - 480\,W + 11\,\sigma_9(n)
\end{aligned}
$$
이고, 옮겨 적으면 주장이다.

$n = 1$이면 왼쪽은 빈 합이라 $0$이고 오른쪽은 $11 - 10 - 1 = 0$이다. $n = 2$이면 왼쪽은 $480$이고, 오른쪽은
$$
\begin{aligned}
&11 \cdot 513 - 40 \cdot 129 - 3 \\
&\quad = 5643 - 5160 - 3 = 480
\end{aligned}
$$
이다.
:::

:::exercise[처음 계수가 정수인 형식]
$k$가 짝수이고 $d = \dim_{\mathbb{C}} \mathbf{M}_k \ge 1$이라 하자.

1. $f \in \mathbf{M}_k$이고 $0 \le n \le d - 1$인 모든 $n$에서 $f$의 $q^n$의 계수가 정수이면, $f$의 $q$-전개의 계수가 모두 정수임을 보여라.
2. $k = 12$에서, 정수라고 가정하는 계수를 처음 $d - 1$개로 줄이면 1번이 성립하지 않음을 보여라.
:::

:::solution
1. $d$에 대한 귀납법으로 보인다. $d \ge 1$이라 하고, $d \ge 2$이면 $\dim_{\mathbb{C}} \mathbf{M}_{k'} = d - 1$인 모든 짝수 $k'$에서 주장이 성립한다고 하자. $k \ge 0$이고 $k \ne 2$이므로 $4a + 6b = k$인 $0$ 이상인 정수 $a$, $b$가 있다([[e4-e6-generate-modular-forms|E₄ 와 E₆ 이 만드는 기저]]의 (1)). $g = \mathbf{E}_4^a\mathbf{E}_6^b$는 상수항이 $1$이고 계수가 모두 정수인 $\mathbf{M}_k$의 원소이다([[q-expansion-of-eisenstein-series|아이젠슈타인 급수의 q-전개]]의 (5)).

   $f(\infty)$는 정수이고, $u = f - f(\infty)\,g$는 $\mathbf{S}_k$의 원소이며 처음 $d$개의 계수가 정수이다. [[cusp-forms-are-multiples-of-discriminant|첨점 형식은 Δ 의 배수]]의 (1)에 의해 $u = \mathbf{\Delta}h$인 $h \in \mathbf{M}_{k-12}$가 있다. $\mathbf{M}_k \ne \mathbf{S}_k$이므로 [[products-of-modular-forms|모듈러 형식의 공간과 곱]]의 (3)과 첨점 형식은 Δ 의 배수의 (3)에 의해 $\dim_{\mathbb{C}} \mathbf{M}_{k-12} = d - 1$이다.

   $d = 1$이면 $h$는 영함수이고 $f = f(\infty)\,g$이므로 끝난다. $d \ge 2$라 하자. $u$와 $h$의 $n$번째 계수를 $u_n$, $h_n$으로 쓰면 첨점 형식은 Δ 의 배수의 (2)와 $\boldsymbol{\tau}(1) = 1$에 의해 $n \ge 1$에서
   $$
   h_{n-1} = u_n - \sum_{m=2}^{n} \boldsymbol{\tau}(m)\,h_{n-m}
   $$
   이다. $\boldsymbol{\tau}$의 값은 정수이고([[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (2)) $1 \le n \le d - 1$에서 $u_n$이 정수이므로, $h_0, h_1, \dots, h_{d-2}$가 차례로 정수이다. 귀납법의 가정에 의해 $h$의 계수는 모두 정수이고, $u = \mathbf{\Delta}h$와 $f = f(\infty)\,g + u$의 계수도 모두 정수이다.
2. $k = 12$이면 $d = 2$이다. $\frac{1}{2}\mathbf{\Delta} \in \mathbf{M}_{12}$의 상수항은 정수 $0$이지만 $q$의 계수는 $\frac{1}{2}$이다.
:::

:::exercise[τ(n) 을 5 와 7 로 나눈 나머지]
$n$이 자연수라 하자.

1. $4\,\mathbf{E}_4\,\mathbf{D}\mathbf{E}_6 - 6\,\mathbf{E}_6\,\mathbf{D}\mathbf{E}_4 = -3456\,\mathbf{\Delta}$임을 보여라.
2. $\boldsymbol{\tau}(n) \equiv n\,\sigma_1(n) \pmod 5$임을 보여라.
3. $\boldsymbol{\tau}(n) \equiv n\,\sigma_3(n) \pmod 7$임을 보여라.
4. $n$을 $7$로 나눈 나머지가 $0$, $3$, $5$, $6$ 가운데 하나이면 $\boldsymbol{\tau}(n)$이 $7$의 배수임을 보여라.
:::

:::solution
1. [[ramanujan-differential-identities|라마누잔의 미분 항등식]]의 (3)을 넣으면 $\mathbf{E}_2$가 든 항이 지워지고
   $$
   \begin{aligned}
   &4\,\mathbf{E}_4\,\mathbf{D}\mathbf{E}_6 - 6\,\mathbf{E}_6\,\mathbf{D}\mathbf{E}_4 \\
   &\quad = 2\,\mathbf{E}_4(\mathbf{E}_2\mathbf{E}_6 - \mathbf{E}_4^2) \\
   &\qquad - 2\,\mathbf{E}_6(\mathbf{E}_2\mathbf{E}_4 - \mathbf{E}_6) \\
   &\quad = -2\,(\mathbf{E}_4^3 - \mathbf{E}_6^2)
   \end{aligned}
   $$
   이다. [[discriminant-from-e4-and-e6|1728Δ = E₄³ − E₆²]]의 (1)에 의해 이것은 $-3456\,\mathbf{\Delta}$이다.
2. $\mathbf{E}_4$, $\mathbf{E}_6$의 계수와 $\boldsymbol{\tau}$의 값은 정수이므로 1번의 $q^n$의 계수를 법 $5$로 견줄 수 있다. $n \ge 1$에서 $\mathbf{E}_4$의 계수 $240\,\sigma_3(n)$은 $5$의 배수이다. 그러므로 $\mathbf{D}\mathbf{E}_4$의 계수는 모두 $5$의 배수이고, $\mathbf{E}_4\,\mathbf{D}\mathbf{E}_6$의 $q^n$의 계수는 $\mathbf{D}\mathbf{E}_6$의 계수 $-504\,n\,\sigma_5(n)$과 합동이다. 따라서
   $$
   \begin{aligned}
   &{-3456}\,\boldsymbol{\tau}(n) \\
   &\quad \equiv -2016\,n\,\sigma_5(n) \pmod 5
   \end{aligned}
   $$
   이다. $-3456 \equiv -2016 \equiv -1 \pmod 5$이므로 $\boldsymbol{\tau}(n) \equiv n\,\sigma_5(n) \pmod 5$이다. [[fermats-little-theorem|페르마의 소정리]]의 (2)에 의해 $n$의 모든 양의 약수 $e$에서 $e^5 \equiv e \pmod 5$이므로 $\sigma_5(n) \equiv \sigma_1(n) \pmod 5$이다.
3. $504 = 7 \cdot 72$이므로 $n \ge 1$에서 $\mathbf{E}_6$의 계수는 $7$의 배수이고, $\mathbf{D}\mathbf{E}_6$의 계수는 모두 $7$의 배수이다. 이번에는 $\mathbf{E}_6\,\mathbf{D}\mathbf{E}_4$의 $q^n$의 계수가 $240\,n\,\sigma_3(n)$과 법 $7$로 합동이므로
   $$
   \begin{aligned}
   &{-3456}\,\boldsymbol{\tau}(n) \\
   &\quad \equiv -1440\,n\,\sigma_3(n) \pmod 7
   \end{aligned}
   $$
   이다. $3456 = 7 \cdot 493 + 5$, $1440 = 7 \cdot 205 + 5$이고 $5$와 $7$은 서로소이므로 [[congruence-cancellation|합동식의 소거 법칙]]에 의해 주장을 얻는다.
4. $7 \mid n$이면 3번에서 바로 나온다. $n$을 $7$로 나눈 나머지가 $3$, $5$, $6$ 가운데 하나라 하자. $27$, $125$, $216$을 $7$로 나눈 나머지는 모두 $6$이므로 $n^3 \equiv -1 \pmod 7$이다. $e$가 $n$의 양의 약수이면 $7 \nmid e$이고 $e^3\,(n/e)^3 \equiv -1 \pmod 7$이다. 양변에 $e^3$을 곱하고 페르마의 소정리의 (1) $e^6 \equiv 1 \pmod 7$을 쓰면 $(n/e)^3 \equiv -e^3 \pmod 7$이다. 모든 약수에 걸쳐 더하면, $e$가 $n$의 약수 전체를 한 번씩 지날 때 $n/e$도 그러하므로([[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]의 (3)의 (ii))
   $$
   \sigma_3(n) \equiv -\sigma_3(n) \pmod 7
   $$
   이다. 곧 $7 \mid 2\sigma_3(n)$이고 $2$와 $7$은 서로소이므로 $7 \mid \sigma_3(n)$이다. 3번에 의해 $7 \mid \boldsymbol{\tau}(n)$이다.

[[ramanujan-tau-function|라마누잔 τ 함수]]의 (3)의 값으로 확인하면 $\boldsymbol{\tau}(3) = 252 = 7 \cdot 36$, $\boldsymbol{\tau}(5) = 4830 = 7 \cdot 690$, $\boldsymbol{\tau}(6) = -6048 = -7 \cdot 864$이다.
:::
