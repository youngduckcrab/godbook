---
title: 판별식의 아래 어림
title_en: Minkowski's Lower Bound for the Discriminant
aliases: [민코프스키의 판별식 정리, 판별식의 절댓값은 1 보다 크다, Minkowski's theorem on the discriminant, Hermite–Minkowski theorem, lower bound for the discriminant]
kind: theorem
field: number-theory
msc: ["11R29", "11R04", "11H06"]
level: undergrad
summary: "차수가 n 인 수체의 판별식의 절댓값은 3 의 n제곱의 4분의 1 보다 크다. 따라서 차수가 2 이상이면 3 이상이고 판별식을 나누는 소수가 있으며, 판별식의 절댓값이 1 인 수체는 유리수체를 옮긴 것뿐이다. 판별식의 절댓값을 정해 두면 차수도 위로 눌린다."
requires: [small-elements-in-ideals, number-field, signature-of-a-number-field, discriminant-of-a-number-field, discriminant-of-a-basis, definition-of-pi, trigonometric-values-and-pi-estimates, factorial, bernoulli-inequality, mathematical-induction, power-of-a-real-number, order-properties-of-reals, square-root-exists, fundamental-theorem-of-arithmetic, prime-number, divisibility, quadratic-field, integral-basis-of-cubic-fields]
proof: full
sources:
  - ref: stein-algebraic-number-theory
    loc: "7.1절 The Class Group, Corollary 7.1.9 와 증명 pp.82–83; 20장 Exercises, 30 p.205"
    checked: original
    note: "출처의 진술은 K 가 ℚ 가 아니면 판별식의 절댓값이 1 보다 크다는 것이고, (3)이 이것을 포함한다. 증명은 류의 대표에 관한 Theorem 7.1.2 를 단위 아이디얼에 써서 (1)의 식을 얻는 것이다. 오른쪽이 1 보다 크다는 것은 '(exercise)' 로 남긴다. 이 항목은 아이디얼의 원소에 관한 정리에서 (1)을 얻고, 남겨진 부등식을 (2)로 증명한다. p.83 의 뒤따르는 문장은 이 결과에서 분기하는 소수가 있다는 것을 끌어낸다. 이 항목은 판별식을 나누는 소수가 있다는 것까지만 적는다. 연습문제 30 의 힌트는 같은 어림으로 차수가 2005 인 수체의 판별식이 커야 함을 보이라는 것이고, (5)와 예시 '판별식의 절댓값이 100 이하인 수체의 차수'와 같은 발상이다."
  - ref: mathlib4-number-fields
    loc: "Mathlib/NumberTheory/NumberField/Discriminant/Basic.lean:259–276, abs_discr_ge', :297–325, abs_discr_ge, :327–337, abs_discr_gt_two"
    checked: original
    note: "abs_discr_ge' 가 (1)이다. abs_discr_ge 는 차수가 2 이상일 때 판별식의 절댓값이 4/9 와 3π/4 의 n제곱의 곱 이상이라는 것이고, 차수에 대한 귀납과 베르누이 부등식으로 보인다. (3)의 상수는 이보다 약하고 식이 간단하다. abs_discr_gt_two 는 Hermite–Minkowski 정리라는 이름으로 절댓값이 2 보다 크다는 것을 진술한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수체와 그 차수는 [[number-field|수체]]의 것이고, 매장의 유형 $(r, s)$는 [[signature-of-a-number-field|매장의 유형과 판별식의 부호]], $\Delta_K$는 [[discriminant-of-a-number-field|수체의 판별식]]의 것이다. $\pi$는 [[definition-of-pi|원주율]], $n!$은 [[factorial|계승]], 소수는 [[prime-number|소수]]의 것이다.

자연수 $m$에 대하여
$$
a_m = \Bigl(\frac{\pi}{4}\Bigr)^{m} \Bigl(\frac{m^m}{m!}\Bigr)^{2}
$$
으로 둔다. $K$는 차수가 $n$이고 매장의 유형이 $(r, s)$인 수체이다. 다음이 성립한다.

1. (민코프스키의 어림)
   $$
   |\Delta_K| \ge \Bigl(\frac{\pi}{4}\Bigr)^{2s} \Bigl(\frac{n^n}{n!}\Bigr)^{2} \ge a_n
   $$
   이다.
2. ($a_m$의 크기) $a_1 = \frac{\pi}{4}$, $a_2 = \frac{\pi^2}{4}$이고, 모든 자연수 $m$에서 $a_{m+1} > 3a_m$이며 $a_m > \frac{3^m}{4}$이다.
3. (판별식의 크기) $|\Delta_K| > \frac{3^n}{4}$이다. $n \ge 2$이면 $|\Delta_K| \ge 3$이고, $\Delta_K$를 나누는 소수가 있다.
4. (판별식의 절댓값이 $1$인 수체) $|\Delta_K| = 1$인 것은 정확히 $K = \iota(\mathbb{Q})$일 때이다.
5. (차수의 어림) $T$가 자연수이고 $|\Delta_K| \le T$이면 $3^n < 4T$이다.
:::

:::english
Number fields and their degrees, the signature $(r, s)$ and the discriminant $\Delta_K$ are as in the corresponding entries. So are $\pi$, $n!$ and prime numbers.

For a natural number $m$ we put
$$
a_m = \Bigl(\frac{\pi}{4}\Bigr)^{m} \Bigl(\frac{m^m}{m!}\Bigr)^{2}.
$$
$K$ is a number field of degree $n$ and signature $(r, s)$. The following hold.

1. (Minkowski's estimate)
   $$
   |\Delta_K| \ge \Bigl(\frac{\pi}{4}\Bigr)^{2s} \Bigl(\frac{n^n}{n!}\Bigr)^{2} \ge a_n.
   $$
2. (Size of $a_m$) $a_1 = \frac{\pi}{4}$ and $a_2 = \frac{\pi^2}{4}$, and for every natural number $m$ we have $a_{m+1} > 3a_m$ and $a_m > \frac{3^m}{4}$.
3. (Size of the discriminant) $|\Delta_K| > \frac{3^n}{4}$. If $n \ge 2$, then $|\Delta_K| \ge 3$ and there is a prime number dividing $\Delta_K$.
4. (Number fields whose discriminant has absolute value $1$) $|\Delta_K| = 1$ exactly when $K = \iota(\mathbb{Q})$.
5. (A bound for the degree) If $T$ is a natural number and $|\Delta_K| \le T$, then $3^n < 4T$.
:::

## 직관

정수환의 $0$이 아닌 원소는 노름의 절댓값이 $1$ 이상입니다. 한편 민코프스키 정리는 노름의 절댓값이 $\mathsf{B}_K$ 이하인 $0$이 아닌 원소가 있다고 말합니다. 두 말이 함께 맞으려면 $\mathsf{B}_K$가 $1$ 이상이어야 합니다. $\mathsf{B}_K$는 판별식의 절댓값의 제곱근에 차수와 유형만으로 정해지는 수를 곱한 것이므로, 판별식이 너무 작을 수 없습니다.

그림으로는 이렇습니다. 판별식의 절댓값이 작으면 정수환의 격자가 촘촘합니다. 격자가 지나치게 촘촘하면 원점 가까이에 $0$이 아닌 격자의 점이 들어오는데, 그런 점은 노름이 $1$보다 작아집니다. 정수환에는 그런 원소가 없습니다.

차수가 하나 늘 때마다 아래 어림 $a_n$은 $3$배 넘게 커집니다. 그래서 차수가 큰 수체의 판별식은 반드시 큽니다. 거꾸로는 말할 수 없습니다. 이차 수체의 판별식의 절댓값은 얼마든지 커집니다.

## 증명

:::idea
(1)은 $\mathsf{B}_K \ge 1$을 $\sqrt{|\Delta_K|}$에 대해 푼 것이다. (2)는 이웃한 두 항의 비를 계산해 베르누이 부등식을 쓴다. 나머지는 이 두 부등식에서 나온다.
:::

:::hint
$\frac{(m+1)^{m+1}}{(m+1)!}$을 $\frac{m^m}{m!}$으로 나누면 어떤 거듭제곱이 남는가?
:::

:::proof
**(1)** [[small-elements-in-ideals|아이디얼 안의 노름이 작은 원소]]의 (3)에 의해
$$
1 \le \mathsf{B}_K = \Bigl(\frac{4}{\pi}\Bigr)^{s} \frac{n!}{n^n} \sqrt{|\Delta_K|}
$$
이다. 양수 $\bigl(\frac{\pi}{4}\bigr)^{s}\frac{n^n}{n!}$을 곱하면 $\sqrt{|\Delta_K|} \ge \bigl(\frac{\pi}{4}\bigr)^{s}\frac{n^n}{n!}$이고, 양변이 양수이므로 제곱해도 부등호가 유지된다. 이것이 첫째 부등식이다. 원주율의 (4)에 의해 $0 < \frac{\pi}{4} < 1$이고, $n = r + 2s \ge 2s$이므로 $\bigl(\frac{\pi}{4}\bigr)^{2s} \ge \bigl(\frac{\pi}{4}\bigr)^{n}$이다([[power-of-a-real-number|실수의 거듭제곱]]의 (6)의 (iv)). 이것이 둘째 부등식이다.

**(2)** $a_1 = \frac{\pi}{4} \cdot 1$이고 $a_2 = \frac{\pi^2}{16} \cdot \bigl(\frac{4}{2}\bigr)^2 = \frac{\pi^2}{4}$이다. $(m+1)! = m!\,(m+1)$이므로
$$
\begin{aligned}
\frac{(m+1)^{m+1}}{(m+1)!} &= \frac{(m+1)^m}{m!} \\
&= \Bigl(1 + \frac{1}{m}\Bigr)^{m} \frac{m^m}{m!}
\end{aligned}
$$
이다. 따라서
$$
a_{m+1} = \frac{\pi}{4} \Bigl(1 + \frac{1}{m}\Bigr)^{2m} a_m
$$
이다. [[bernoulli-inequality|베르누이 부등식]]에 의해 $\bigl(1 + \frac{1}{m}\bigr)^{m} \ge 1 + m \cdot \frac{1}{m} = 2$이므로 $\bigl(1 + \frac{1}{m}\bigr)^{2m} \ge 4$이다. $a_m > 0$이고 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이므로 $a_{m+1} \ge \pi a_m > 3a_m$이다. 또 $a_1 = \frac{\pi}{4} > \frac{3}{4}$이고, $a_m > \frac{3^m}{4}$이면 $a_{m+1} > 3a_m > \frac{3^{m+1}}{4}$이다. 귀납법에 의해 모든 자연수 $m$에서 $a_m > \frac{3^m}{4}$이다.

**(3)** (1)과 (2)에 의해 $|\Delta_K| \ge a_n > \frac{3^n}{4}$이다. $n \ge 2$이면 $\frac{3^n}{4} \ge \frac{9}{4} > 2$이고 $|\Delta_K|$는 정수이므로(수체의 판별식의 (2)) $|\Delta_K| \ge 3$이다. [[fundamental-theorem-of-arithmetic|산술의 기본정리]]의 1에 의해 $2$ 이상인 정수 $|\Delta_K|$는 소수의 곱이므로, 그것을 나누는 소수가 있다. 그 소수는 $\Delta_K$도 나눈다.

**(4)** $K = \iota(\mathbb{Q})$이면 $\Delta_K = 1$이다(수체의 판별식의 (2)). $K \ne \iota(\mathbb{Q})$이면 $n \ge 2$이므로(수체의 (1)) (3)에 의해 $|\Delta_K| \ge 3$이다.

**(5)** (3)에 의해 $\frac{3^n}{4} < |\Delta_K| \le T$이다.
:::

## 예시와 반례

:::example[차수가 2, 3 일 때의 값]
(1)의 가운데 값을 유형마다 계산하고 앞에서 본 수체의 판별식과 견주겠습니다.

- 차수가 $2$이면 $\bigl(\frac{4}{2}\bigr)^2 = 4$입니다. 유형이 $(2, 0)$이면 $|\Delta_K| \ge 4$이고, $(0, 1)$이면 $|\Delta_K| \ge \frac{\pi^2}{4}$, 곧 약 $2.47$ 이상입니다. $\iota(\mathbb{Q})(\sqrt{5})$의 판별식은 $5$, $\iota(\mathbb{Q})(\sqrt{-3})$의 판별식은 $-3$입니다.
- 차수가 $3$이면 $\bigl(\frac{27}{6}\bigr)^2 = 20.25$입니다. 유형이 $(3, 0)$이면 $|\Delta_K| \ge 20.25$이고, $(1, 1)$이면 약 $12.49$ 이상입니다. [[integral-basis-of-cubic-fields|삼차체의 정수 기저]]의 (2)와 (4)에는 유형이 $(1, 1)$이고 판별식이 $-23$인 수체와 유형이 $(3, 0)$이고 판별식이 $49$인 수체가 있습니다.

$\iota(\mathbb{Q})(\sqrt{-3})$이 보여 주듯 (3)의 $|\Delta_K| \ge 3$에서 $3$을 더 큰 수로 바꿀 수 없습니다.
:::

:::example[판별식의 절댓값이 100 이하인 수체의 차수]
(5)에 $T = 100$을 넣으면 $3^n < 400$이므로 $n \le 5$입니다. (1)을 바로 쓰면 조금 더 나옵니다. $a_5 = \bigl(\frac{\pi}{4}\bigr)^5 \bigl(\frac{3125}{120}\bigr)^2$은 약 $202.7$이어서 $100$보다 큽니다. 따라서 $|\Delta_K| \le 100$이면 $n \le 4$입니다.
:::

:::counterexample[정수가 아닌 원소를 넣은 기저의 판별식]
(3)은 정수 기저의 판별식에 관한 것입니다. $K = \iota(\mathbb{Q})(i)$의 기저 $1, \frac{i}{2}$의 판별식은 $\bigl(\frac{1}{2}\bigr)^2 \cdot (-4) = -1$이고 절댓값이 $1$입니다([[discriminant-of-a-basis|수체의 원소의 열의 판별식]]의 (2)). $\frac{i}{2}$는 대수적 정수가 아니므로 (3)과 어긋나지 않습니다. 정수환 안에서 기저를 잡으면 판별식의 절댓값은 $|\Delta_K| = 4$보다 작아질 수 없습니다.
:::

## 확인 질문

:::check[판별식이 −1 인 수체가 있을까요?]
없습니다. $|\Delta_K| = 1$이면 (4)에 의해 $K = \iota(\mathbb{Q})$이고, 그 판별식은 $1$입니다. 같은 까닭으로 판별식이 $2$나 $-2$인 수체도 없습니다. 차수가 $2$ 이상이면 절댓값이 $3$ 이상이고, 차수가 $1$이면 판별식이 $1$이기 때문입니다.
:::

:::check[차수가 1 일 때 (1)은 무엇을 말할까요?]
$n = 1$, $s = 0$이므로 $|\Delta_K| \ge 1 \ge \frac{\pi}{4}$입니다. $\Delta_K = 1$이므로 첫째 부등식은 등호입니다. 정수환 $\iota(\mathbb{Z})$에서 $0$이 아닌 원소의 크기가 $1$ 이상이라는 사실과 딱 맞습니다.
:::

:::check[유형이 다르면 같은 차수에서 어림이 어떻게 달라질까요?]
$s$가 하나 늘 때마다 (1)의 가운데 값에 $\bigl(\frac{\pi}{4}\bigr)^2$, 곧 약 $0.617$이 곱해집니다. 그래서 실매장이 많을수록 아래 어림이 큽니다. 차수가 $4$이면 유형 $(4, 0)$, $(2, 1)$, $(0, 2)$에서 차례로 약 $113.8$, $70.2$, $43.3$입니다.
:::
