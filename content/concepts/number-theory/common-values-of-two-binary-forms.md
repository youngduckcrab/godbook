---
title: 두 변수 이차형식 둘이 함께 나타내는 값
title_en: Common Values of Two Binary Quadratic Forms
aliases: [두 이변수 이차형식의 공통값, 네 변수 대각형의 비등방 판정, common values of two binary quadratic forms, anisotropic quaternary forms over Q_p]
kind: theorem
field: number-theory
msc: ["11E08", "11E20"]
level: undergrad
summary: 실수체나 p진수체에서 ax² + by² 과 cx² + dy² 이 함께 나타내는 0 이 아닌 값이 없는 것은, abcd 가 제곱이고 a, b 의 힐베르트 기호와 c, d 의 힐베르트 기호가 서로 다를 때뿐이다. 여기서 세 변수 대각형이 나타내지 못하는 수는 많아야 한 종류라는 것이 나오고, 모든 소수 p 에서 비등방인 네 변수 대각형을 적을 수 있다.
proof: full
requires: [prime-number, quadratic-residue, p-adic-numbers, diagonalization-of-quadratic-forms, isotropic-quadratic-form, hyperbolic-plane, represented-values-and-isotropy, hilbert-symbol, hilbert-symbol-for-odd-primes, hilbert-symbol-for-two, hilbert-symbol-is-bilinear-and-nondegenerate, values-of-binary-forms-over-p-adic-numbers]
sources:
  - ref: hasse-principle-blueprint
    loc: "Hasse–Minkowski 절, Lemma isotr_of_rk_four 의 증명, blueprint/src/quadratic_forms.tex:453–464"
    checked: original
    note: "출처는 네 변수 이차형식을 두 변수씩 나누고, 함께 나타내는 값 x 의 조건을 두 힐베르트 기호의 조건으로 적는다. (1)의 증명의 첫 단계와 같다. 출처는 그 조건을 만족하는 유리수 x 를 찾는 데 쓰고, 이 항목은 체 하나에서 그런 x 가 언제 없는지를 쓴다."
  - ref: jayyswan-hasse-minkowski-lean
    loc: "represents_three_of_not_isSquare, HasseMinkowski/HilbertSymbol/Local.lean:672–768; local_splitting, HasseMinkowski/RankFour.lean:92–104"
    checked: original
    note: "−(b₁b₂b₃)x 가 제곱이 아니면 세 변수 대각형이 x 를 나타낸다는 형식 증명으로, (2)의 (i)이다. 출처도 두 기호의 값을 함께 정하는 보조정리로 증명한다. 출처의 주석은 역이 거짓이라고 적고, (2)의 (ii)가 그 역이 성립하는 경우를 가른다. local_splitting 은 등방인 네 변수 대각형을 둘씩 나누면 함께 나타내는 값이 있다는 것으로, (1)에서 (나)이면 (가)라는 것의 대우이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "5.4절 Maximal lattices, Theorem 5.31, p.71–72; 7.1절, Lemma 7.7, p.85; 7.4절, Lemma 7.30 의 증명, p.94; Theorem 7.35 의 증명, p.96"
    checked: original
    note: "출처는 잉여체가 유한한 완비 이산 값매김환의 분수체에서 4차원의 비등방 이차형식이 동치를 빼고 하나 있고 행렬식이 1 이라는 것을 격자로 증명한다. (3)은 ℚ_p 에서 그런 이차형식을 계수로 적은 것이고, (1)에 의해 행렬식이 제곱이라는 것도 나온다. Lemma 7.30 의 증명은 그 이차형식을 [1] ⟂ [−a] ⟂ [−b] ⟂ [ab] 꼴로 적고 사원수 대수의 노름으로 본다. (3)의 (ii)는 a = ε, b = p 인 경우이다. Theorem 7.35 의 증명은 세 변수가 어떤 값을 나타내지 않으면 네 변수의 행렬식이 제곱이 된다는 것을 쓰는데, (2)의 (i)과 같은 논법이다."
  - ref: hasse-principle-blueprint
    loc: "Corollary prod_isotropic_iff 와 증명, blueprint/src/quadratic_forms.tex:216–231"
    checked: original
    note: "(1)에서 (가)와 (나)가 같다는 것을 아무 체 위의 비퇴화 이차형식 둘에 대하여 진술한 것이다. (다)는 거기에 없고, 힐베르트 기호를 쓰는 이 항목의 체에서만 뜻이 있다."
  - ref: gnilke-et-al-quadratic-form-invariants
    loc: "2.1 Classification of quadratic forms over Q in dimension 2, Proposition 6, Theorem 7, p.6–7"
    checked: original
    note: "출처는 유리수체에서 p ≡ 3 (mod 4) 이면 ⟨1, 1⟩ 과 ⟨p, p⟩ 가 동치가 아니라는 것을 법 4 로 보인다. (3)의 (iii)과 예시 '3진수에서 함께 나타내는 값이 없는 두 이차형식' 은 같은 두 이차형식을 p진수에서 견준 것이다."
  - ref: clark-euclidean-adc-forms
    loc: "1. Introduction, Corollary 2 앞의 설명, p.2"
    checked: original
    note: "세 제곱의 합이 ℚ₂ 에서 7 의 종류만 놓치고 나머지 일곱 종류를 모두 나타낸다고 적는다. 예시 '2진수의 세 제곱의 합이 놓치는 종류' 와 같은 예이다. −1 과 7 은 같은 종류이다. 출처는 4ᵃ·7 의 원시적인 2진 정수 표현이 없다는 것으로 말하고, 이 항목은 (2)로 말한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$K$는 $\mathbb{R}$이거나, 어떤 [[prime-number|소수]] $p$에 대한 [[p-adic-numbers|p진수체]] $\mathbb{Q}_p$이다. $K^{\times}$는 $0$이 아닌 원소의 군이고 $(a, b)_K$는 [[hilbert-symbol|힐베르트 기호]]이다. 대각형 $\mathsf{q}[a_1, \dots, a_n]$은 [[diagonalization-of-quadratic-forms|이차형식의 대각화]], 등방, 비등방과 "나타낸다"는 [[isotropic-quadratic-form|등방인 이차형식과 나타내는 값]]의 것이다. $a, b, c, d, e \in K^{\times}$라 하자. 다음이 성립한다.

1. (두 변수씩 나눈 네 변수) 다음 세 조건은 서로 같다.
   - (가) $\mathsf{q}[a, b, -c, -d]$는 비등방이다.
   - (나) $\mathsf{q}[a, b]$와 $\mathsf{q}[c, d]$가 함께 나타내는 $K^{\times}$의 원소가 없다.
   - (다) $abcd$가 $K$에서 제곱이고 $(a, b)_K \ne (c, d)_K$이다.
2. (세 변수가 놓치는 값)
   - (i) $\mathsf{q}[a, b, c]$가 $e$를 나타내지 않으면 $e = -abc\,s^2$인 $s \in K^{\times}$가 있다. 곧 $\mathsf{q}[a, b, c]$는 $-abc$와 제곱을 곱하는 차이뿐인 원소를 뺀 $K^{\times}$의 모든 원소를 나타낸다.
   - (ii) $\mathsf{q}[a, b, c]$가 비등방인 것은 정확히 $\mathsf{q}[a, b, c]$가 $-abc$를 나타내지 않을 때이다.
3. (비등방인 네 변수 대각형) 다음 대각형은 비등방이다. 따라서 모든 소수 $p$에 대하여 $\mathbb{Q}_p$ 위에 비등방인 $4$차원의 이차형식이 있다.
   - (i) $\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, 1, 1]$.
   - (ii) $p$가 홀수이고 $\varepsilon$이 법 $p$의 [[quadratic-residue|이차비잉여]]인 정수일 때, $\mathbb{Q}_p$에서 $\mathsf{q}[1, -\varepsilon, -p, \varepsilon p]$.
   - (iii) $p \equiv 3 \pmod 4$일 때, $\mathbb{Q}_p$에서 $\mathsf{q}[1, 1, -p, -p]$.
:::

:::english
Let $K$ be $\mathbb{R}$, or $\mathbb{Q}_p$ for a prime number $p$. Let $K^{\times}$ be the group of nonzero elements, let $(a, b)_K$ be the Hilbert symbol, and let $\mathsf{q}[a_1, \dots, a_n]$ be the diagonal form with coefficients $a_1, \dots, a_n$. Let $a, b, c, d, e \in K^{\times}$. The following hold.

1. (Four variables split into two pairs) The following three conditions are equivalent.
   - (a) $\mathsf{q}[a, b, -c, -d]$ is anisotropic.
   - (b) No element of $K^{\times}$ is represented by both $\mathsf{q}[a, b]$ and $\mathsf{q}[c, d]$.
   - (c) $abcd$ is a square in $K$ and $(a, b)_K \ne (c, d)_K$.
2. (Values missed by three variables)
   - (i) If $\mathsf{q}[a, b, c]$ does not represent $e$, then $e = -abc\,s^2$ for some $s \in K^{\times}$. In other words, $\mathsf{q}[a, b, c]$ represents every element of $K^{\times}$ except possibly those that differ from $-abc$ by a square factor.
   - (ii) $\mathsf{q}[a, b, c]$ is anisotropic exactly when it does not represent $-abc$.
3. (Anisotropic forms in four variables) The following diagonal forms are anisotropic. Hence for every prime $p$ there is an anisotropic quadratic form of dimension $4$ over $\mathbb{Q}_p$.
   - (i) $\mathsf{q}[1, 1, 1, 1]$ over $\mathbb{Q}_2$.
   - (ii) $\mathsf{q}[1, -\varepsilon, -p, \varepsilon p]$ over $\mathbb{Q}_p$, if $p$ is odd and $\varepsilon$ is an integer that is a quadratic nonresidue modulo $p$.
   - (iii) $\mathsf{q}[1, 1, -p, -p]$ over $\mathbb{Q}_p$, if $p \equiv 3 \pmod 4$.
:::

## 직관

네 변수의 식이 $0$이 되는지를 묻는 대신, 두 변수씩 나누어 왼쪽과 오른쪽이 같은 값을 가질 수 있는지를 묻습니다. [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]]에 의해 왼쪽의 값은 한 기호의 값을 맞추는 수들이고 오른쪽의 값도 그렇습니다. 그러니 한 수에 두 주문을 할 때 언제 부딪치는지를 알면 되고, 그것은 [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]]의 마지막 번호가 말해 줍니다. 두 주문이 부딪치는 까닭은 하나뿐이어서, 같은 부분군의 서로 다른 잉여류를 요구할 때입니다.

(2)는 (1)에서 변수 하나를 값으로 읽은 것입니다. $\mathsf{q}[a, b, c]$가 $e$를 나타내지 못하면 $\mathsf{q}[a, b, c, -e]$가 비등방이고, 그러면 네 계수의 곱이 제곱이어야 하므로 $e$의 종류가 정해집니다. 등방인 이차형식은 모든 값을 나타내므로, 놓치는 종류가 있는지 없는지가 등방인지 아닌지와 같은 말이 됩니다.

## 증명

:::idea
(1)은 함께 나타내는 값의 조건을 두 힐베르트 기호의 조건으로 옮기고, 두 조건이 함께 풀리지 않는 경우의 판정을 쓴다. (2)의 (i)은 (1)을 $\mathsf{q}[a, b, c, -e]$에 쓴다. (2)의 (ii)에서는 $e = -abc$일 때 (1)의 기호 조건이 $\mathsf{q}[a, b]$가 $-c$를 나타낸다는 말이 됨을 보인다.
:::

:::hint
(1)에서 $x = a$는 첫째 조건을, $x = c$는 둘째 조건을 만족합니다. 그래서 두 조건은 저마다 풀립니다.
:::

:::hint
(2)의 (ii)에서는 $(-c, -abc)_K$에 $(a, b)_K = (a, -ab)_K$ 꼴의 규칙을 써 보세요.
:::

:::proof
"기호의 ($n$)", "쌍선형의 ($n$)", "두 변수의 ($n$)", "나타내는 값의 ($n$)"은 차례로 [[hilbert-symbol|힐베르트 기호]], [[hilbert-symbol-is-bilinear-and-nondegenerate|힐베르트 기호의 쌍선형성과 비퇴화성]], [[values-of-binary-forms-over-p-adic-numbers|p진수 위의 두 변수 이차형식이 나타내는 값]], [[represented-values-and-isotropy|나타내는 값의 판정]]의 번호이다.

**(1)의 증명.** (가)와 (나)가 같다는 것은 나타내는 값의 (3)이다. 두 변수의 (1)에 의해, $x \in K^{\times}$를 두 이차형식이 함께 나타내는 것은 정확히
$$
\begin{gathered}
(x, -ab)_K = (a, b)_K, \\
(x, -cd)_K = (c, d)_K
\end{gathered}
$$
일 때이다. $\mathsf{q}[a, b]$는 $(1, 0)$에서의 값 $a$를 나타내고 $\mathsf{q}[c, d]$는 $c$를 나타내므로, 첫째 조건은 $x = a$가, 둘째 조건은 $x = c$가 만족한다. 따라서 쌍선형의 (5)를 $d_1 = -ab$, $d_2 = -cd$, $s_1 = (a, b)_K$, $s_2 = (c, d)_K$로 쓸 수 있다. 두 조건을 함께 만족하는 $x$가 없는 것은 정확히 $d_1d_2 = abcd$가 제곱이고 $(a, b)_K \ne (c, d)_K$일 때이다. 이것이 (나)와 (다)가 같다는 말이다.

**(2)의 (i).** $\mathsf{q}[a, b, c]$가 $e$를 나타내지 않으면 나타내는 값의 (2)에 의해 $\mathsf{q}[a, b, c, -e]$는 비등방이다. (1)에서 $c$, $d$를 $-c$, $e$로 바꾸어 쓰면 $ab(-c)e = -abc\,e$가 제곱이다. $-abc\,e = t^2$이라 하면 $t \ne 0$이고
$$
e = -abc\,\Bigl(\frac{t}{abc}\Bigr)^2
$$
이다.

**(2)의 (ii).** $\mathsf{q}[a, b, c]$가 등방이면, 계수가 모두 $0$이 아니어서 비퇴화이므로([[diagonalization-of-quadratic-forms|이차형식의 대각화]]의 (1)의 (ii)) [[hyperbolic-plane|이차형식의 쌍곡평면]]의 (3)의 (iii)에 의해 $-abc$를 나타낸다.

거꾸로 $\mathsf{q}[a, b, c]$가 $-abc$를 나타낸다고 하자. 나타내는 값의 (2)에 의해 $\mathsf{q}[a, b, c, abc]$는 등방이다. (1)에서 $c$, $d$를 $-c$, $-abc$로 바꾸어 쓰면, $ab(-c)(-abc) = (abc)^2$은 제곱이므로 $(a, b)_K = (-c, -abc)_K$이어야 한다. 기호의 (5)를 두 원소 $-c$와 $-ab$에 쓰면 $-(-c)(-ab) = -abc$이므로
$$
(-c, -abc)_K = (-c, -ab)_K
$$
이다. 따라서 $(-c, -ab)_K = (a, b)_K$이고, 두 변수의 (1)에 의해 $\mathsf{q}[a, b]$는 $-c$를 나타낸다. 나타내는 값의 (2)에 의해 $\mathsf{q}[a, b, c]$는 등방이다.

**(3)의 증명.** 저마다 (1)의 (다)를 확인한다.

(i) $a = b = 1$, $c = d = -1$이다. 곱은 $1$이고, $(1, 1)_2 = 1$이다. $-1 \equiv 3 \pmod 4$이므로 [[hilbert-symbol-for-two|소수 2 의 힐베르트 기호]]의 (2)에 의해 $(-1, -1)_2 = -1$이다.

(ii) $a = 1$, $b = -\varepsilon$, $c = p$, $d = -\varepsilon p$이다. 곱은 $(\varepsilon p)^2$이고 $(1, -\varepsilon)_p = 1$이다. 기호의 (5)와 [[hilbert-symbol-for-odd-primes|홀수인 소수의 힐베르트 기호]]의 (3)의 (ii), (1)의 (iii)에 의해 $(p, -\varepsilon p)_p = (p, \varepsilon)_p = -1$이다.

(iii) $a = b = 1$, $c = d = p$이다. 곱은 $p^2$이고 $(1, 1)_p = 1$이다. 홀수인 소수의 힐베르트 기호의 (3)의 (iii)에 의해 $(p, p)_p = -1$이다.
:::

## 예시와 반례

:::example[3진수에서 함께 나타내는 값이 없는 두 이차형식]
$\mathbb{Q}_3$에서 $\mathsf{q}[1, 1]$과 $\mathsf{q}[3, 3]$은 곱이 $9$로 제곱이고 $(1, 1)_3 = 1$, $(3, 3)_3 = -1$이므로 함께 나타내는 값이 없습니다. 곧 $x^2 + y^2 = 3z^2 + 3w^2$의 $3$진수해는 $(0, 0, 0, 0)$뿐이고, 유리수해도 그렇습니다. (3)의 (iii)에서 $p = 3$인 경우입니다.
:::

:::example[5진수에서 비등방인 네 변수 대각형]
$p = 5$에서 $\varepsilon = 2$로 잡으면 (3)의 (ii)는 $\mathsf{q}[1, -2, -5, 10]$입니다. $5 \equiv 1 \pmod 4$이므로 (3)의 (iii)은 쓸 수 없고, 실제로 $-1$이 $\mathbb{Q}_5$에서 제곱이어서 $\mathsf{q}[1, 1, -5, -5]$는 $\mathsf{q}[1, 1]$부터 이미 등방입니다.
:::

:::example[2진수의 세 제곱의 합이 놓치는 종류]
$\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, 1]$은 (3)의 (i)에서 계수를 뽑은 것이므로 비등방입니다. (2)에 의해 나타내지 못하는 것은 $-1$에 $0$이 아닌 제곱을 곱한 $2$진수뿐이고, 나머지 일곱 종류는 모두 나타냅니다.
:::

:::counterexample[곱이 제곱이라는 것만으로는 모자란 네 변수]
$\mathbb{Q}_2$에서 $\mathsf{q}[1, 1, -1, -1]$은 계수의 곱이 제곱이지만 $(1, 0, 1, 0)$에서 값이 $0$이므로 등방입니다. (1)의 (다)에서 두 기호는 모두 $(1, 1)_2 = 1$로 같습니다.
:::

:::counterexample[유리수체로 옮기면 깨지는 (2)]
$K$가 $\mathbb{R}$이나 $\mathbb{Q}_p$라는 가정을 $\mathbb{Q}$로 바꿀 수 없습니다. $\mathbb{Q}$에서 $\mathsf{q}[1, 1, 1]$이 나타내는 값은 모두 양수이므로 $-1$도 $-2$도 나타내지 않습니다. 그런데 $-2$는 $-1$에 유리수의 제곱을 곱한 수가 아닙니다. 놓치는 종류가 하나를 넘습니다.
:::

## 확인 질문

:::check[$K = \mathbb{R}$일 때 (1)의 (다)는 어떤 경우인가?]
$abcd > 0$이고 $(a, b)_{\mathbb{R}} \ne (c, d)_{\mathbb{R}}$입니다. $a$, $b$의 부호가 다르면 $c$, $d$의 부호도 달라야 하는데 그러면 두 기호가 모두 $1$이므로 해당하지 않습니다. $a$, $b$의 부호가 같으면 $c$, $d$의 부호도 같고, 기호가 다르다는 것은 $a$, $b$와 $c$, $d$ 가운데 정확히 한 쌍이 음수라는 것입니다. 곧 $a$, $b$, $-c$, $-d$의 부호가 모두 같은 경우입니다.
:::

:::check[$\mathsf{q}[a, b, c]$가 등방이면 놓치는 종류는 몇 개인가?]
없습니다. (2)의 (ii)에 의해 $-abc$를 나타내고, (2)의 (i)에 의해 다른 종류도 모두 나타냅니다. 이차형식의 쌍곡평면의 (3)의 (iii)에서 바로 나오기도 합니다.
:::
