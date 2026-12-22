---
title: 음의 정수에서의 제타 함수의 값
title_en: Values of the Zeta Function at Negative Integers
aliases: [음의 홀수에서의 제타 함수의 값, "zeta function at negative integers", "zeta(-1) = -1/12"]
kind: theorem
field: number-theory
msc: ["11M06", "11B68"]
level: undergrad
summary: "함수 방정식에 짝수에서의 값을 넣으면 ζ(1 − 2k) = (−1)^k (2k)! ζ(2k)/(k 4^k π^(2k)) 이다. π 의 거듭제곱이 사라져 이 값은 0 이 아닌 유리수이고, ζ(−1) = −1/12, ζ(−3) = 1/120, ζ(−5) = −1/252, ζ(−7) = 1/240, ζ(−9) = −1/132 이다."
requires: [zeta-on-the-punctured-plane, zeta-at-even-integers, definition-of-pi, factorial-from-zero, rational-and-irrational-numbers, complex-field, functional-equation-of-zeta, complex-gamma-function, extended-gamma-function, complex-power-of-a-positive-real, trivial-zeros-of-zeta]
proof: full
sources:
  - ref: perez-marco-riemann-hypothesis
    loc: "2.2절 Value at negative integers, p.10; 2.3절 First proof of the functional equation, p.11"
    checked: original
    note: "출처는 z/(exp(z) − 1) 의 전개식의 계수로 정한 베르누이 수 B_n 과 경로 적분으로 ζ(1 − n) = (−1)^(1−n) B_n/n 을 얻고, 여기에서 0, −1, −3, −5, −7 에서의 값을 적는다. 값은 (3)과 같다. −9 에서의 값은 출처의 B_10 = 5/66 을 그 식에 넣으면 나온다. p.11 은 함수 방정식으로 거꾸로 짝수에서의 값을 구한다. p.10 에는 B_1 = 1 로 인쇄되어 있는데, 그 전개식의 z 의 계수는 −1/2 이고 ζ(0) = −1/2 은 −1/2 을 넣은 값이다. 예시 '분모를 다시 세기'의 −1/252 와 확인 질문 'ζ(−1) 을 (1)로'의 −1/12 는 p.10 에 있는 값이고, p.11 은 (1)과 같은 관계를 반대 방향으로 써서 ζ(2n) 이 유리수에 π^(2n) 을 곱한 수임을 읽는다(확인 질문 '유리수라는 말이 놀라운가요?'의 첫 문장)."
  - ref: mathlib4-fourier-gamma
    loc: "riemannZeta_two_mul_nat (Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean:200–214), riemannZeta_neg_nat_eq_bernoulli' (Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean:241–249), riemannZeta_neg_nat_eq_bernoulli (Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean:255–259), riemannZeta_neg_three (Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean:265–267), riemannZeta_neg_five (Mathlib/NumberTheory/LSeries/HurwitzZetaValues.lean:269–271)"
    checked: original
    note: "0 이하의 정수에서의 값을 베르누이 수로 적은 두 꼴과, −3 과 −5 에서의 값이다. riemannZeta_two_mul_nat 의 주석은 ζ(2k) 의 공식과 음의 정수에서의 값이 함수 방정식을 거쳐 동치라고 적는다. (1)이 그 관계이다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "4절 Special values of L-functions, pp.51–52"
    checked: original
    note: "후르비츠 제타 함수의 −k 에서의 값을 베르누이 다항식으로 적고, 'most tidily stated in terms of values at negative integers' 라고 말한다. k 는 1 이상이다. 증명은 푸리에 급수로 한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
제타 함수 $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$는 [[zeta-on-the-punctured-plane]], 자연수 $k$에 대한 유리수 $b_k = (-1)^{k+1}\,\frac{2\zeta(2k)}{\pi^{2k}}$는 [[zeta-at-even-integers]], 원주율 $\pi$는 [[definition-of-pi]], 계승($0! = 1$)은 [[factorial-from-zero]], 유리수는 [[rational-and-irrational-numbers]]의 것이다. $n$이 정수이고 $n \ne 1$이면 $\zeta(n)$은 실수인 복소수이고([[zeta-on-the-punctured-plane]]의 (5)), 실수인 복소수를 실수로 읽는 약속은 [[complex-field]]의 것이다. 아래에서 $k$는 자연수이다.

1. (**음의 홀수에서의 값**)
   $$
   \zeta(1 - 2k) = \frac{(-1)^k\,(2k)!}{k\,4^k\,\pi^{2k}}\,\zeta(2k)
   $$
   이다.
2. (**유리수**)
   $$
   \zeta(1 - 2k) = -\frac{(2k - 1)!}{4^k}\,b_k
   $$
   이다. 따라서 $\zeta(1 - 2k)$는 유리수이고, $k$가 홀수이면 음수, $k$가 짝수이면 양수이다.
3. (처음 다섯 값)
   $$
   \begin{gathered}
   \zeta(-1) = -\frac{1}{12}, \quad \zeta(-3) = \frac{1}{120}, \\
   \zeta(-5) = -\frac{1}{252}, \quad \zeta(-7) = \frac{1}{240}, \\
   \zeta(-9) = -\frac{1}{132}
   \end{gathered}
   $$
   이다.
4. ($0$ 이하의 정수) $0$ 이상인 모든 정수 $n$에서 $\zeta(-n)$은 유리수이다. $\zeta(-n) = 0$인 것은 정확히 $n$이 $2$ 이상의 짝수일 때이다.
:::

:::english
The zeta function $\zeta : \mathbb{C} - \{1\} \to \mathbb{C}$ is that of the entry on the zeta function on the punctured plane, the rational numbers $b_k = (-1)^{k+1}\,\frac{2\zeta(2k)}{\pi^{2k}}$ for natural numbers $k$ those of the entry on the zeta function at even integers, $\pi$ that of the entry on pi, factorials (with $0! = 1$) those of the entry on factorials from zero, and rational numbers those of the entry on rational and irrational numbers. If $n$ is an integer with $n \ne 1$, then $\zeta(n)$ is a complex number that is real (item (5) of the entry on the zeta function on the punctured plane), and the convention for reading such a complex number as a real number is that of the entry on the field of complex numbers. Below, $k$ is a natural number.

1. (**Values at negative odd integers**)
   $$
   \zeta(1 - 2k) = \frac{(-1)^k\,(2k)!}{k\,4^k\,\pi^{2k}}\,\zeta(2k) .
   $$
2. (**Rationality**)
   $$
   \zeta(1 - 2k) = -\frac{(2k - 1)!}{4^k}\,b_k .
   $$
   Hence $\zeta(1 - 2k)$ is a rational number, negative if $k$ is odd and positive if $k$ is even.
3. (The first five values)
   $$
   \begin{gathered}
   \zeta(-1) = -\frac{1}{12}, \quad \zeta(-3) = \frac{1}{120}, \\
   \zeta(-5) = -\frac{1}{252}, \quad \zeta(-7) = \frac{1}{240}, \\
   \zeta(-9) = -\frac{1}{132} .
   \end{gathered}
   $$
4. (Integers at most $0$) For every integer $n \ge 0$, $\zeta(-n)$ is a rational number. $\zeta(-n) = 0$ exactly when $n$ is an even number that is at least $2$.
:::

## 직관

함수 방정식은 $s$와 $1 - s$에서의 값을 잇습니다. $s = 2k$를 넣으면 $1 - s = 1 - 2k$이므로, 급수로 아는 $\zeta(2k)$에서 음의 홀수에서의 값이 나옵니다. $\zeta(2k)$는 유리수에 $\pi^{2k}$을 곱한 수였습니다. 함수 방정식의 $\pi^{1/2 - 2k}$과 감마함수의 $\frac{1}{2} - k$에서의 값에 들어 있는 $\sqrt{\pi}$가 이 $\pi^{2k}$을 정확히 지워서 유리수만 남습니다.

거꾸로 $\zeta(3), \zeta(5), \dots$에 대해서는 이 방법이 아무것도 알려 주지 않습니다. $s = 2k + 1$의 짝은 $-2k$이고 거기에서 $\zeta$의 값은 $0$입니다. 함수 방정식의 두 쪽이 모두 $0$이 되어 $\zeta(2k + 1)$이 식에서 사라집니다.

많은 책이 이 값을 베르누이 수 $B_n$으로 $\zeta(1 - 2k) = -\frac{B_{2k}}{2k}$라고 적습니다. 여기의 $b_k$로는 $B_{2k} = \frac{(2k)!}{4^k}\,b_k$입니다. 이 강의는 베르누이 수를 따로 정의하지 않고 $b_k$로 씁니다.

## 증명

:::idea
[[functional-equation-of-zeta]]의 (3)에 $s = 2k$를 넣고 두 감마함수의 값을 계승으로 바꾼다.
:::

:::hint
$\frac{1 - 2k}{2} = \frac{1}{2} - k$이다. 음의 반정수에서의 감마함수의 값을 어디에서 구했는가?
:::

:::proof
**1단계: (1).** $s = 2k$는 $0$도 $1$도 아니고 음의 짝수도 아니다. [[functional-equation-of-zeta]]의 (3)에 의해
$$
\begin{aligned}
\zeta(1 - 2k) &= \pi^{1/2 - 2k}\,\Gamma(k) \\
&\qquad \cdot \mathsf{G}\Bigl(\frac{1}{2} - k\Bigr)\,\zeta(2k)
\end{aligned}
$$
이다. [[complex-gamma-function]]의 (4)와 [[extended-gamma-function]]의 (1)의 (i)에 의해 $\Gamma(k) = (k - 1)!$이다. $\frac{1}{2} - k$는 정수가 아니므로 [[extended-gamma-function]]의 (1)의 (ii)와 (5)에 의해
$$
\begin{aligned}
\mathsf{G}\Bigl(\frac{1}{2} - k\Bigr) &= \frac{1}{\Gamma(\frac{1}{2} - k)} \\
&= \frac{(2k)!}{(-4)^k\,k!\,\sqrt{\pi}}
\end{aligned}
$$
이다. $\frac{(k - 1)!}{k!} = \frac{1}{k}$이고 $\frac{1}{(-4)^k} = \frac{(-1)^k}{4^k}$이며 $\pi^{1/2 - 2k} = \sqrt{\pi}\,\pi^{-2k}$이므로([[complex-power-of-a-positive-real]]의 (1)과 (3)의 (i)), 이것을 넣으면 (1)이다.

**2단계: (2).** [[zeta-at-even-integers]]의 (3)에 의해 $\zeta(2k) = \frac{(-1)^{k+1}\,b_k}{2}\,\pi^{2k}$이다. (1)에 넣으면 $(-1)^k(-1)^{k+1} = -1$이므로
$$
\begin{aligned}
\zeta(1 - 2k) &= -\frac{(2k)!}{2k\,4^k}\,b_k \\
&= -\frac{(2k - 1)!}{4^k}\,b_k
\end{aligned}
$$
이다. 같은 항목의 (3)에 의해 $b_k$는 유리수이므로, $b_k = \frac{p}{q}$인 정수 $p$, $q$($q \ne 0$)를 잡으면 $\zeta(1 - 2k) = \frac{-(2k - 1)!\,p}{4^k\,q}$이고 이것은 유리수이다. (1)에서 $\zeta(2k) \ge 1$이므로([[zeta-at-even-integers]]의 (1)) $\zeta(1 - 2k)$의 부호는 $(-1)^k$의 부호이다.

**3단계: (3).** [[zeta-at-even-integers]]의 (4)의 $b_1, \dots, b_5$를 (2)에 넣으면
$$
\begin{aligned}
\zeta(-1) &= -\frac{1!}{4} \cdot \frac{1}{3} = -\frac{1}{12}, \\
\zeta(-3) &= \frac{3!}{16} \cdot \frac{1}{45} = \frac{1}{120}, \\
\zeta(-5) &= -\frac{5!}{64} \cdot \frac{2}{945} = -\frac{1}{252}, \\
\zeta(-7) &= \frac{7!}{256} \cdot \frac{1}{4725} = \frac{1}{240}, \\
\zeta(-9) &= -\frac{9!}{1024} \cdot \frac{2}{93555} \\
&= -\frac{1}{132}
\end{aligned}
$$
이다.

**4단계: (4).** $n = 0$이면 $\zeta(0) = -\frac{1}{2}$이다([[trivial-zeros-of-zeta]]의 (1)). $n$이 홀수이면 $n = 2k - 1$인 자연수 $k$가 있고 (2)에 의해 $\zeta(-n)$은 $0$이 아닌 유리수이다. $n$이 $2$ 이상의 짝수이면 $\zeta(-n) = 0$이다([[trivial-zeros-of-zeta]]의 (3)).
:::

## 예시와 반례

:::example[분모를 다시 세기]
$k = 3$일 때의 계산을 따라가 봅시다. $5! = 120$이고 $4^3 = 64$이므로 $\frac{120}{64} \cdot \frac{2}{945} = \frac{240}{60480} = \frac{1}{252}$입니다. 앞의 부호는 $-1$입니다. (1)로 구해도 같습니다. $\zeta(6) = \frac{\pi^6}{945}$이므로 $\frac{(-1)^3 \cdot 6!}{3 \cdot 64} \cdot \frac{1}{945} = -\frac{720}{181440} = -\frac{1}{252}$입니다.
:::

:::example[값의 크기]
(1)의 절댓값은 $\frac{2\,(2k - 1)!}{(2\pi)^{2k}}\,\zeta(2k)$로도 쓸 수 있습니다. $a_k = \frac{2\,(2k - 1)!}{(2\pi)^{2k}}$로 두면 $\zeta(2k) \ge 1$이므로 $|\zeta(1 - 2k)| \ge a_k$입니다. $\frac{a_{k+1}}{a_k} = \frac{2k(2k + 1)}{4\pi^2}$이고, 이 비는 $k \ge 3$이면 $1$보다 크며 $k$와 함께 끝없이 커집니다. 처음 다섯 값만 보면 $0$ 가까이에 머무는 것 같지만, 음의 홀수를 따라 왼쪽으로 멀리 가면 $|\zeta|$의 값은 얼마든지 커집니다.
:::

:::counterexample[절댓값이 줄어든다고 넘겨짚기]
$\frac{1}{12} > \frac{1}{120} > \frac{1}{252}$만 보고 $|\zeta(1 - 2k)|$가 $k$와 함께 줄어든다고 할 수는 없습니다. 바로 다음 값이 $\frac{1}{240}$이고 이것은 $\frac{1}{252}$보다 큽니다. 그다음 값 $\frac{1}{132}$은 더 큽니다.
:::

:::counterexample[거듭제곱의 합으로 읽기]
$\zeta(-3) = \frac{1}{120}$을 $1^3 + 2^3 + 3^3 + \cdots$의 합이라고 읽을 수는 없습니다. 이 급수의 부분합은 $1, 9, 36, 100, \dots$으로 커지고 급수는 발산합니다. $\zeta(-3)$은 $1 < \operatorname{Re} s$에서 급수로 정한 함수를 정칙함수로 넓혔을 때의 값입니다.
:::

## 확인 질문

:::check[ζ(−1) 을 (1)로]
$\zeta(2) = \frac{\pi^2}{6}$을 (1)에 넣어 $\zeta(-1)$을 구해 보세요.

**답.** $k = 1$이므로 $\frac{(-1) \cdot 2}{1 \cdot 4 \cdot \pi^2} \cdot \frac{\pi^2}{6} = -\frac{1}{12}$입니다.
:::

:::check[부호만 알아내기]
$b_{10}$을 계산하지 않고 $\zeta(-19)$의 부호를 말할 수 있나요?

**답.** 있습니다. $1 - 2k = -19$이면 $k = 10$이고 짝수입니다. (2)에 의해 $\zeta(-19)$는 양수입니다. 부호는 (1)의 $(-1)^k$에서만 옵니다. 나머지 인수는 모두 양수입니다.
:::

:::check[유리수라는 말이 놀라운가요?]
$\zeta(2k)$는 유리수에 $\pi^{2k}$을 곱한 수입니다. (1)의 어느 인수가 $\pi^{2k}$을 지우나요?

**답.** 분모의 $\pi^{2k}$입니다. 이것은 함수 방정식의 $\pi^{1/2 - 2k}$과 $\mathsf{G}(\frac{1}{2} - k)$에 들어 있는 $\frac{1}{\sqrt{\pi}}$을 곱한 것입니다.
:::
