---
title: p진수 위의 두 변수 이차형식이 나타내는 값
title_en: Values of Binary Quadratic Forms over the p-adic Numbers
aliases: [두 변수 이차형식의 값의 판정, 이변수 이차형식이 나타내는 p진수, values represented by a binary form over Q_p, binary quadratic forms and Hilbert symbols]
kind: theorem
field: number-theory
msc: ["11E08", "11E16"]
level: undergrad
summary: 실수체나 p진수체에서 ax² + by² 이 0 이 아닌 수 e 를 값으로 갖는지는 e 와 −ab 의 힐베르트 기호가 a 와 b 의 힐베르트 기호와 같은지로 판정된다. −ab 가 제곱이면 모든 수가 값이 되고, 제곱이 아니면 제곱을 곱하는 차이를 빼고 센 종류의 절반이 값이 된다. p진수체에서는 언제나 두 종류 이상이 값으로 나온다.
proof: full
requires: [prime-number, p-adic-numbers, left-coset, diagonalization-of-quadratic-forms, isotropic-quadratic-form, represented-values-and-isotropy, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate]
sources:
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Lemma represents_iff_rk_2 와 증명, blueprint/src/quadratic_forms.tex:303–314"
    checked: original
    note: "(1)의 진술이다. 출처는 ℚ_p 와 ℝ 에서 함께 진술하고, 오른쪽을 Hasse–Minkowski invariant 로, −ab 를 discriminant 로 적는다. 출처는 세 변수의 판정을 먼저 증명하고 그것에서 얻는다. 이 항목은 하세 불변량을 쓰지 않고 세 계수의 판정에서 바로 전개한다. 출처의 증명(309–314줄)은 첫 계수를 1 로 놓고 시작하는데, 1 을 나타내지 않는 두 변수 이차형식은 그런 꼴과 동치가 아니다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "represents_weightedSumSquares_two_iff, HasseMinkowski/HilbertSymbol/Local.lean:121–133; weightedSumSquares_two_represents_iff_ternary, 같은 파일:54–119; exists_not_isSquare_and_not_isSquare_mul, 같은 파일:540–557"
    checked: original
    note: "(1)의 형식 증명이다. 기호의 쌍선형성이 성립하는 체에서 진술하고, 이 항목처럼 세 변수의 판정을 거쳐 (ea, eb) 를 전개한다. 뒤의 정리는 제곱이 아닌 c 마다 c₂ 와 cc₂ 가 모두 제곱이 아닌 c₂ 가 ℚ_p 에 있다는 것으로, (3)의 (iii)처럼 ℚ_p 에 종류가 셋 이상이라는 것을 쓴다."
  - ref: hasse-principle-blueprint
    loc: "Quadratic Forms over ℚ_p 절, Lemma HM_inv_well_defined 의 증명에서 n = 2 인 경우, blueprint/src/quadratic_forms.tex:260"
    checked: original
    note: "두 변수 이차형식이 1 을 나타내는 것이 두 계수의 기호가 1 인 것과 같다는 것을 적는다. 둘째 확인 질문과 같은 내용이다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, Proposition 6, p.6–7; 2.2 Legendre and Hilbert symbols, Theorem 16 과 그 증명, p.10"
    checked: original
    note: "출처는 유리수체에서 ⟨p, p⟩ 와 ⟨1, 1⟩ 이 동치인 것이 p 가 두 제곱수의 합일 때라는 것을 보이고, (n, n)_p 가 −1 인 소수로 그것을 다시 적는다. 반례 '행렬식이 같고 나타내는 값이 하나도 겹치지 않는 두 이차형식' 은 p = 3 인 경우를 3진수에서 본 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이다. $K^{\times}$는 $0$이 아닌 원소의 군이고, $(a, b)_K$와 $\mathsf{N}_K(a)$는 [[hilbert-symbol|힐베르트 기호]]의 것이다. 종류의 대표의 집합 $R \subseteq K^{\times}$는 [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 것이다. $R$의 원소는 $\mathbb{R}$에서 $2$개, $p$가 홀수일 때 $\mathbb{Q}_p$에서 $4$개, $\mathbb{Q}_2$에서 $8$개이다. 대각형 $\mathsf{q}[a, b]$는 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다.

$a, b \in K^{\times}$라 하자. 다음이 성립한다.

1. (판정) $e \in K^{\times}$에 대하여, $\mathsf{q}[a, b]$가 $e$를 나타내는 것은 정확히
   $$
   (e, -ab)_K = (a, b)_K
   $$
   일 때이다.
2. (값 전체) $\mathsf{q}[a, b]$가 나타내는 $K^{\times}$의 원소 전체는, $K^{\times}$의 부분군 $\mathsf{N}_K(-ab)$의 [[left-coset|잉여류]] $a\,\mathsf{N}_K(-ab)$이다.
3. (종류의 개수) $\mathsf{q}[a, b]$가 $e$를 나타내는지는 $e$에 $K^{\times}$의 원소의 제곱을 곱해도 바뀌지 않는다.
   - (i) $-ab$가 $K$에서 제곱이면 $\mathsf{q}[a, b]$는 $K^{\times}$의 모든 원소를 나타낸다.
   - (ii) $-ab$가 $K$에서 제곱이 아니면 $\mathsf{q}[a, b]$가 나타내는 $R$의 원소는 $R$의 원소의 절반이다. 곧 $\mathbb{R}$에서 $1$개, $p$가 홀수일 때 $\mathbb{Q}_p$에서 $2$개, $\mathbb{Q}_2$에서 $4$개이다.
   - (iii) $K = \mathbb{Q}_p$라 하자. 모든 $e_0 \in \mathbb{Q}_p^{\times}$에 대하여, $\mathsf{q}[a, b]$가 나타내고 $e/e_0$이 $\mathbb{Q}_p$에서 제곱이 아닌 $e \in \mathbb{Q}_p^{\times}$가 있다.
:::

:::english
Let $K$ be $\mathbb{R}$, or $\mathbb{Q}_p$ for a prime number $p$. Let $K^{\times}$ be the group of nonzero elements, let $(a, b)_K$ be the Hilbert symbol, and let $\mathsf{N}_K(a)$ be the subgroup defined with it. Let $R \subseteq K^{\times}$ be the set of representatives of the classes of $K^{\times}$ modulo squares fixed in the entry on bilinearity. It has $2$ elements for $\mathbb{R}$, $4$ elements for $\mathbb{Q}_p$ with $p$ odd, and $8$ elements for $\mathbb{Q}_2$. Let $\mathsf{q}[a, b]$ be the diagonal form with coefficients $a$, $b$.

Let $a, b \in K^{\times}$. The following hold.

1. (Criterion) For $e \in K^{\times}$, the form $\mathsf{q}[a, b]$ represents $e$ exactly when $(e, -ab)_K = (a, b)_K$.
2. (All values) The set of elements of $K^{\times}$ represented by $\mathsf{q}[a, b]$ is the coset $a\,\mathsf{N}_K(-ab)$ of the subgroup $\mathsf{N}_K(-ab)$ of $K^{\times}$.
3. (Number of classes) Whether $\mathsf{q}[a, b]$ represents $e$ does not change when $e$ is multiplied by the square of an element of $K^{\times}$.
   - (i) If $-ab$ is a square in $K$, then $\mathsf{q}[a, b]$ represents every element of $K^{\times}$.
   - (ii) If $-ab$ is not a square in $K$, then $\mathsf{q}[a, b]$ represents exactly half of the elements of $R$: $1$ for $\mathbb{R}$, $2$ for $\mathbb{Q}_p$ with $p$ odd, and $4$ for $\mathbb{Q}_2$.
   - (iii) Let $K = \mathbb{Q}_p$. For every $e_0 \in \mathbb{Q}_p^{\times}$ there is an $e \in \mathbb{Q}_p^{\times}$ represented by $\mathsf{q}[a, b]$ such that $e/e_0$ is not a square in $\mathbb{Q}_p$.
:::

## 직관

$ax^2 + by^2 = e$가 풀리는지는 계수가 셋인 물음입니다. 양변에 $ez^2$을 곱하는 셈으로 식을 고치면 $aex^2 + bey^2 = z^2$이 되고, 이것은 힐베르트 기호 하나의 값입니다. 그 기호를 쌍선형성으로 펼치면 $e$가 들어 있는 부분이 $(e, -ab)_K$ 하나로 모입니다. 그래서 $e$에 대한 조건은 한 기호의 값을 맞추는 것뿐입니다.

$a$와 $b$는 두 가지 일을 나누어 맡습니다. 곱 $-ab$는 어떤 부분군을 쓰는지를 정하고, 기호 $(a, b)_K$는 그 부분군의 두 잉여류 가운데 어느 쪽인지를 정합니다. $-ab$가 제곱이면 부분군이 전체이므로 고를 것이 없습니다.

$p$진수체에는 제곱을 곱하는 차이를 빼고 세어도 넷이나 여덟 종류의 수가 있으므로, 절반만 나와도 두 종류 이상입니다. 실수체에는 두 종류뿐이어서 절반이 하나입니다. (3)의 (iii)이 실수체에서 깨지는 까닭이 이것이고, 변수가 많은 이차형식이 $p$진수체와 실수체에서 다르게 움직이는 것도 여기에서 갈라집니다.

## 증명

:::idea
$e$를 나타낸다는 것을 $\mathsf{q}[a, b, -e]$가 등방이라는 말로 바꾸고, 세 계수의 판정으로 힐베르트 기호 $(ae, be)_K$의 값으로 옮긴 다음 쌍선형성으로 펼친다. (2)와 (3)은 (1)을 부분군과 종류의 말로 읽은 것이다.
:::

:::hint
$(ae, be)_K$를 네 기호로 펼친 뒤, $(e, e)_K = (e, -1)_K$를 쓰면 $e$가 든 기호 셋이 하나로 모입니다.
:::

:::proof
"기호의 ($n$)", "쌍선형의 ($n$)", "나타내는 값의 ($n$)"은 차례로 [[hilbert-symbol|힐베르트 기호]], [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]], [[represented-values-and-isotropy|나타내는 값의 판정]]의 번호이다.

**(1)의 증명.** 나타내는 값의 (2)에 의해 $\mathsf{q}[a, b]$가 $e$를 나타내는 것은 정확히 $\mathsf{q}[a, b, -e]$가 등방일 때이다. 나타내는 값의 (4)를 $c = -e$로 쓰면, 이것은 정확히 $aex^2 + bey^2 = z^2$이고 $(x, y, z) \ne (0, 0, 0)$인 $x, y, z \in K$가 있을 때, 곧 $(ae, be)_K = 1$일 때이다. 쌍선형의 (1)과 기호의 (1), (6)에 의해
$$
\begin{aligned}
&(ae, be)_K \\
&= (a, b)_K (a, e)_K (e, b)_K (e, e)_K \\
&= (a, b)_K (e, ab)_K (e, -1)_K \\
&= (a, b)_K (e, -ab)_K
\end{aligned}
$$
이다. 두 기호는 $1$이거나 $-1$이므로 곱이 $1$인 것은 정확히 두 기호가 같을 때이다.

**(2)의 증명.** 기호의 (5)에 의해 $(a, -ab)_K = (a, b)_K$이다. $e \in K^{\times}$에 대하여 (1)과 쌍선형의 (1)을 쓰면, $\mathsf{q}[a, b]$가 $e$를 나타내는 것은 정확히 $(e, -ab)_K = (a, -ab)_K$일 때, 곧 $(a^{-1}e, -ab)_K = 1$일 때이다. 기호의 (1)과 (3)의 (ii)에 의해 이것은 $a^{-1}e \in \mathsf{N}_K(-ab)$, 곧 $e \in a\,\mathsf{N}_K(-ab)$와 같다. $\mathsf{N}_K(-ab)$가 $K^{\times}$의 부분군이라는 것은 기호의 (3)의 (i)이다.

**(3)의 증명.** 첫 문장은 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 (2)이다.

(i) $-ab$가 제곱이면 기호의 (3)의 (iii)에 의해 $\mathsf{N}_K(-ab) = K^{\times}$이므로 (2)에서 나온다.

(ii) $-ab$가 제곱이 아니라 하자. (1)에 의해 $\mathsf{q}[a, b]$가 $c \in R$를 나타내는 것은 정확히 $(-ab, c)_K = (a, b)_K$일 때이다. 쌍선형의 (4)의 (ii)에 의해 $(-ab, c)_K = 1$인 $c \in R$의 개수와 $(-ab, c)_K = -1$인 $c \in R$의 개수는 같고, 그 개수가 진술에 적은 것이다.

(iii) (i)과 (ii)에 의해 $\mathsf{q}[a, b]$는 $R$의 서로 다른 두 원소 $c$, $c'$을 나타낸다. $c/e_0$과 $c'/e_0$이 모두 제곱이면 $c = c'y^2$인 $y \in \mathbb{Q}_p^{\times}$가 있다. $\mathbb{Q}_p^{\times}$의 원소마다 그것과 제곱을 곱하는 차이뿐인 $R$의 원소는 하나뿐이므로 $c = c'$이 되어 어긋난다. 따라서 $c$와 $c'$ 가운데 하나를 $e$로 잡으면 된다.
:::

## 예시와 반례

:::example[3진수에서 두 제곱의 합]
$\mathbb{Q}_3$에서 $\mathsf{q}[1, 1]$이 나타내는 종류를 구합시다. $-ab = -1$이고 $(1, 1)_3 = 1$이므로 $(e, -1)_3 = 1$인 $e$를 찾으면 됩니다. [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)에 의해 $e$에서 $3$의 지수가 짝수이면 값이 $1$이고, 홀수이면 $\left(\frac{-1}{3}\right) = -1$입니다. 네 종류 $1$, $2$, $3$, $6$ 가운데 $1$과 $2$가 나옵니다. $3$은 $3$진수의 두 제곱의 합이 아닙니다.
:::

:::example[2진수에서 x² + 3y² 이 나타내는 네 종류]
$\mathbb{Q}_2$에서 $a = 1$, $b = 3$이면 $(1, 3)_2 = 1$이고 $-ab = -3$입니다. $-3 \equiv 5 \pmod 8$이므로 $-3$은 제곱을 곱하는 차이를 빼고 $5$와 같습니다. [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (5)의 표에서 $5$의 줄이 $+$인 것은 $1$, $-1$, $5$, $-5$입니다. 곧 $\mathsf{q}[1, 3]$이 나타내는 것은 $2$의 지수가 짝수인 $2$진수 전체입니다. $2$는 나타내지 않습니다.
:::

:::counterexample[실수체의 두 제곱의 합]
(3)의 (iii)은 $K = \mathbb{R}$에서 거짓입니다. $\mathsf{q}[1, 1]$이 나타내는 실수는 양수뿐이므로, $e_0 = 1$로 잡으면 $e/e_0$이 제곱이 아닌 $e$를 하나도 나타내지 않습니다. (3)의 (ii)가 말하는 절반이 실수체에서는 한 종류입니다.
:::

:::counterexample[행렬식이 같고 나타내는 값이 하나도 겹치지 않는 두 이차형식]
$\mathbb{Q}_3$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$은 행렬식의 비가 $3^2$입니다. $-ab$의 종류가 같으므로 두 이차형식은 같은 부분군 $\mathsf{N}_{\mathbb{Q}_3}(-1)$을 씁니다. 그런데 $(1, 1)_3 = 1$이고 $(3, 3)_3 = \left(\frac{-1}{3}\right) = -1$이므로, 앞의 것은 $1$과 $2$의 종류를, 뒤의 것은 $3$과 $6$의 종류를 나타냅니다. 행렬식만으로는 나타내는 값이 정해지지 않습니다.
:::

## 확인 질문

:::check[$K = \mathbb{R}$일 때 (1)은 무엇을 말하는가?]
$a$와 $b$의 부호가 다르면 $-ab > 0$이므로 $(e, -ab)_{\mathbb{R}} = 1$이고, 하나가 양수이므로 $(a, b)_{\mathbb{R}} = 1$입니다. 그래서 모든 $e$를 나타냅니다. 부호가 같으면 $-ab < 0$이므로 $(e, -ab)_{\mathbb{R}}$는 $e > 0$일 때 $1$, $e < 0$일 때 $-1$입니다. $a, b > 0$이면 $(a, b)_{\mathbb{R}} = 1$이라 양수만, $a, b < 0$이면 $-1$이라 음수만 나타냅니다.
:::

:::check[$\mathsf{q}[a, b]$가 $1$을 나타내는 것은 언제인가?]
$(1, -ab)_K = 1$이므로 (1)에 의해 정확히 $(a, b)_K = 1$일 때입니다. $ax^2 + by^2 = z^2$이 $(0, 0, 0)$이 아닌 해를 가지면 $z = 1$인 해도 갖는다는 뜻입니다. 이때 (2)의 잉여류는 $1$을 품으므로 $\mathsf{N}_K(-ab)$ 자신입니다.
:::
