---
title: 미분체의 준동형
title_en: Differential Homomorphisms and Differential Ideals
aliases: [미분 준동형, 미분 동형사상, 미분 아이디얼, 미분환의 몫환, differential homomorphism, differential isomorphism, differential ideal]
kind: definition
field: field-theory
msc: ["12H05", "13N15"]
level: undergrad
summary: 미분과 교환하는 환 준동형을 미분 준동형이라 하고, 미분에 닫힌 아이디얼을 미분 아이디얼이라 한다. 미분 준동형인지는 생성하는 원소에서만 확인하면 되고, 미분 아이디얼에 대한 몫환에는 미분이 하나로 정해진다. 유리수를 품은 미분환에서는 미분 아이디얼의 근기도 미분 아이디얼이다.
requires: [derivation-of-a-ring, differential-constants, subfield, extension-field, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, quotient-ring, homomorphism-through-a-quotient-ring, first-isomorphism-theorem-for-rings, radical-of-an-ideal, automorphism-group-of-extension]
proof: full
sources:
  - ref: dyckerhoff-inverse-differential-galois
    loc: "2절 Basic Picard-Vessiot theory, p.3; Lemma 2.2, p.5"
    checked: original
    note: "출처는 p.3 에서 미분과 교환하는 환의 사상을 정하고, 근기가 미분에 닫힌 아이디얼이라는 것을 Lemma 2.2 의 증명 안에서 다룬다. (5)는 근기에 대한 부분만 떼어, 유리수를 품은 미분환의 아무 미분 아이디얼에 대해 원소의 식으로 증명한다."
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.2.1절 Abstract differential fields, p.4"
    checked: original
    note: "출처는 미분체에 원소들을 붙인 가장 작은 미분체를 정한다. (2)의 (i)의 것과 같다."
  - ref: mathlib4-differential-fields
    loc: "Mathlib/RingTheory/Derivation/DifferentialRing.lean:46–60 (DifferentialAlgebra), 80–86 (Differential.equiv)"
    checked: original
    note: "DifferentialAlgebra 는 작은 환에서 큰 환으로 가는 사상이 미분과 교환한다는 조건이고, Differential.equiv 는 환 동형사상으로 미분을 옮긴다."
  - ref: singer-differential-galois
    loc: "1.3절 Basic Galois Theory and Applications, Definition 1.3.2, Examples 1.3.3, pp.10–11"
    checked: original
    note: "출처는 피카르–베시오 환을 만들 때 다항식환에 행렬식의 역원을 붙인 미분환을 미분에 닫힌 극대 아이디얼로 나눈다. 예시의 몫으로 지수함수의 관계 넣기도 미분에 닫힌 아이디얼로 나누는 같은 발상이고, 여기서는 변수의 역원을 관계식으로 넣는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 표수와 0 이 아니라는 가정이 빠진 설명 문장, 출처의 쪽수를 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
미분환, 미분체, 미분 부분환, 미분 부분체, 미분 확대체, $a'$은 [[derivation-of-a-ring|환의 미분]]의 것이고, $\operatorname{Const}$는 [[differential-constants|미분 상수]]의 것이다. 환 준동형, 환 동형사상, 핵은 [[ring-homomorphism|환 준동형]], 아이디얼과 진아이디얼은 [[ideal|아이디얼]], 몫환 $R/I$는 [[quotient-ring|몫환]]의 것이다. $R$과 $R_1$은 미분환이다.

**미분 준동형.** 환 준동형 $\varphi : R \to R_1$이 $\varphi(1) = 1$이고 모든 $a \in R$에서
$$
\varphi(a') = \varphi(a)'
$$
일 때 $\varphi$를 **미분 준동형**(differential homomorphism)이라 한다. 전단사인 미분 준동형을 **미분 동형사상**(differential isomorphism)이라 한다.

**미분 아이디얼.** $R$의 아이디얼 $I$가 모든 $a \in I$에서 $a' \in I$일 때 $I$를 $R$의 **미분 아이디얼**(differential ideal)이라 한다.

다음이 성립한다.

1. (미분 준동형의 성질)
   - (i) 항등함수는 미분 동형사상이고, 미분 준동형의 합성은 미분 준동형이며, 미분 동형사상의 역함수는 미분 동형사상이다.
   - (ii) $\varphi : R \to R_1$이 미분 준동형이고 $R_0$이 $R$의 미분 부분환이면 $\varphi(R_0)$은 $R_1$의 미분 부분환이다. $\varphi(\operatorname{Const}(R)) \subseteq \operatorname{Const}(R_1)$이고, $\varphi$가 미분 동형사상이면 둘은 같다. $R$과 $R_1$이 체이면 $\varphi$는 단사이고 $\varphi(R)$은 $R_1$의 미분 부분체이다.
   - (iii) $\varphi, \psi : R \to R_1$이 미분 준동형이면 $\{a \in R : \varphi(a) = \psi(a)\}$는 $R$의 미분 부분환이고, $R$과 $R_1$이 체이면 $R$의 미분 부분체이다.
   - (iv) (생성원에서 확인하기) $\varphi : R \to R_1$이 $\varphi(1) = 1$인 환 준동형이면 $\{a \in R : \varphi(a') = \varphi(a)'\}$은 $1$을 원소로 갖는 $R$의 부분환이고, 이 집합에 속하는 가역원의 역원도 이 집합에 속한다. $R$과 $R_1$이 체이면 이 집합은 $R$의 부분체이다.
2. (생성하는 미분 부분체) $L$이 미분체, $K$가 $L$의 미분 부분체이고 $A \subseteq L$이라 하자.
   - (i) $K$와 $A$를 포함하는 $L$의 미분 부분체 가운데 가장 작은 것이 있다. 그것은 $K$와 $A$를 포함하는 $L$의 미분 부분체 전체의 교집합이다.
   - (ii) $F$가 $K$와 $A$를 포함하는 $L$의 부분체 가운데 가장 작은 것이고 모든 $a \in A$에서 $a' \in F$이면, $F$는 (i)의 미분 부분체와 같다.
3. (몫과 핵)
   - (i) $I$가 $R$의 미분 아이디얼이고 진아이디얼이면, 모든 $a \in R$에서 $(a + I)' = a' + I$인 $R/I$의 미분이 정확히 하나 있다. 이것은 $a$를 $a + I$로 보내는 함수 $R \to R/I$가 미분 준동형인 단 하나의 미분이다. 이후 $R/I$는 이 미분으로 미분환이다.
   - (ii) $\varphi : R \to R_1$이 미분 준동형이면 $\operatorname{Ker} \varphi$는 진아이디얼인 미분 아이디얼이고, $a + \operatorname{Ker} \varphi$를 $\varphi(a)$로 보내는 함수 $R/\operatorname{Ker} \varphi \to \varphi(R)$은 미분 동형사상이다. $I$가 $I \subseteq \operatorname{Ker} \varphi$인 $R$의 미분 아이디얼이면, $a + I$를 $\varphi(a)$로 보내는 함수 $R/I \to R_1$은 미분 준동형이다.
   - (iii) $\varphi : R \to R_1$이 미분 준동형이고 $J$가 $R_1$의 미분 아이디얼이면 $\{a \in R : \varphi(a) \in J\}$는 $R$의 미분 아이디얼이다. $\varphi : R \to R_1$이 전사이고 $I$가 $R$의 미분 아이디얼이면 $\varphi(I)$는 $R_1$의 미분 아이디얼이다.
4. (미분 아이디얼 만들기)
   - (i) $\{0\}$과 $R$은 미분 아이디얼이다. 두 미분 아이디얼의 합은 미분 아이디얼이고, 미분 아이디얼로 이루어진 비어 있지 않은 모임의 교집합은 미분 아이디얼이다.
   - (ii) $a_1, \dots, a_n \in R$이고 $I = a_1R + \cdots + a_nR$이라 하자. 모든 $j$에서 $a_j' \in I$이면 $I$는 미분 아이디얼이다. 특히 $c \in \operatorname{Const}(R)$이면 $cR$은 미분 아이디얼이다.
5. (근기) 모든 자연수 $m$에서 $m \cdot 1$이 $R$의 가역원이라 하자. $I$가 $R$의 미분 아이디얼이면 [[radical-of-an-ideal|아이디얼의 근기]] $\operatorname{rad} I$도 미분 아이디얼이다. 특히 $a^m = 0$인 정수 $m \ge 1$이 있는 $a \in R$ 전체는 $R$의 미분 아이디얼이다.
:::

:::english
Differential rings and fields, differential subrings and subfields, differential extension fields and $a'$ are those of derivations of a ring, and $\operatorname{Const}$ is that of constants. Ring homomorphisms and isomorphisms, kernels, ideals, proper ideals and quotient rings $R/I$ have their usual meaning. Let $R$ and $R_1$ be differential rings.

**Differential homomorphisms.** A ring homomorphism $\varphi : R \to R_1$ with $\varphi(1) = 1$ and
$$
\varphi(a') = \varphi(a)'
$$
for all $a \in R$ is a **differential homomorphism**. A bijective differential homomorphism is a **differential isomorphism**.

**Differential ideals.** An ideal $I$ of $R$ with $a' \in I$ for all $a \in I$ is a **differential ideal** of $R$.

The following hold.

1. (Properties of differential homomorphisms)
   - (i) The identity function is a differential isomorphism, a composition of differential homomorphisms is a differential homomorphism, and the inverse of a differential isomorphism is a differential isomorphism.
   - (ii) If $\varphi : R \to R_1$ is a differential homomorphism and $R_0$ is a differential subring of $R$, then $\varphi(R_0)$ is a differential subring of $R_1$. We have $\varphi(\operatorname{Const}(R)) \subseteq \operatorname{Const}(R_1)$, with equality if $\varphi$ is a differential isomorphism. If $R$ and $R_1$ are fields, then $\varphi$ is injective and $\varphi(R)$ is a differential subfield of $R_1$.
   - (iii) If $\varphi, \psi : R \to R_1$ are differential homomorphisms, then $\{a \in R : \varphi(a) = \psi(a)\}$ is a differential subring of $R$, and a differential subfield of $R$ if $R$ and $R_1$ are fields.
   - (iv) (Checking on generators) If $\varphi : R \to R_1$ is a ring homomorphism with $\varphi(1) = 1$, then $\{a \in R : \varphi(a') = \varphi(a)'\}$ is a subring of $R$ containing $1$, and the inverse of a unit belonging to this set also belongs to it. If $R$ and $R_1$ are fields, this set is a subfield of $R$.
2. (Generated differential subfields) Let $L$ be a differential field, $K$ a differential subfield of $L$ and $A \subseteq L$.
   - (i) There is a smallest differential subfield of $L$ containing $K$ and $A$. It is the intersection of all differential subfields of $L$ containing $K$ and $A$.
   - (ii) If $F$ is the smallest subfield of $L$ containing $K$ and $A$, and $a' \in F$ for all $a \in A$, then $F$ equals the differential subfield of (i).
3. (Quotients and kernels)
   - (i) If $I$ is a differential ideal of $R$ and a proper ideal, there is exactly one derivation of $R/I$ with $(a + I)' = a' + I$ for all $a \in R$. It is the only derivation for which the function $R \to R/I$ sending $a$ to $a + I$ is a differential homomorphism. From now on $R/I$ is a differential ring with this derivation.
   - (ii) If $\varphi : R \to R_1$ is a differential homomorphism, then $\operatorname{Ker} \varphi$ is a differential ideal and a proper ideal, and the function $R/\operatorname{Ker} \varphi \to \varphi(R)$ sending $a + \operatorname{Ker} \varphi$ to $\varphi(a)$ is a differential isomorphism. If $I$ is a differential ideal of $R$ with $I \subseteq \operatorname{Ker} \varphi$, the function $R/I \to R_1$ sending $a + I$ to $\varphi(a)$ is a differential homomorphism.
   - (iii) If $\varphi : R \to R_1$ is a differential homomorphism and $J$ is a differential ideal of $R_1$, then $\{a \in R : \varphi(a) \in J\}$ is a differential ideal of $R$. If $\varphi : R \to R_1$ is surjective and $I$ is a differential ideal of $R$, then $\varphi(I)$ is a differential ideal of $R_1$.
4. (Making differential ideals)
   - (i) $\{0\}$ and $R$ are differential ideals. The sum of two differential ideals is a differential ideal, and the intersection of a nonempty collection of differential ideals is a differential ideal.
   - (ii) Let $a_1, \dots, a_n \in R$ and $I = a_1R + \cdots + a_nR$. If $a_j' \in I$ for all $j$, then $I$ is a differential ideal. In particular $cR$ is a differential ideal if $c \in \operatorname{Const}(R)$.
5. (Radicals) Suppose $m \cdot 1$ is a unit of $R$ for every natural number $m$. If $I$ is a differential ideal of $R$, then its radical $\operatorname{rad} I$ is also a differential ideal. In particular, the set of all $a \in R$ with $a^m = 0$ for some integer $m \ge 1$ is a differential ideal of $R$.
:::

## 직관

환 준동형은 덧셈과 곱셈을 옮깁니다. 미분환에는 미분이라는 연산이 하나 더 있으므로, 그것까지 옮기는 준동형이 알맞은 사상입니다. 번역에 비유하면, 문장을 옮긴 뒤 과거형으로 바꾼 것과 과거형으로 바꾼 뒤 옮긴 것이 같아야 한다는 조건입니다.

이 조건을 모든 원소에서 확인할 필요는 없습니다. (1)의 (iv)에 의해 조건을 만족하는 원소들은 부분환을 이루므로, 환을 생성하는 원소 몇 개만 보면 됩니다.

아이디얼로 나눌 때에도 새 조건이 필요합니다. $a$와 $b$를 같게 보기로 했으면 $a'$과 $b'$도 같게 보아야 합니다. $a - b \in I$이면 $a' - b' \in I$라는 것이 미분 아이디얼의 조건입니다.

(5)의 가정은 $R$ 안에서 자연수로 나눌 수 있다는 것입니다. $a^m$을 미분하면 $m \cdot a^{m-1}a'$이 나오는데, 이 $m$을 지워야 다음 단계로 갈 수 있습니다. 증명은 $a$의 지수를 하나씩 내리면서 $a'$의 지수를 둘씩 올립니다.

## 증명

:::idea
(1)–(4)는 정의와 [[derivation-of-a-ring|환의 미분]]의 (7)에서 나온다. (5)에서는 $a^n \in I$에서 시작해 $a^{n-k}(a')^{2k} \in I$를 $k$에 대한 귀납법으로 보인다. $k = n$이면 $a'$의 거듭제곱이 $I$에 속한다.
:::

:::hint
(5)에서 $x = a^{n-k}(a')^{2k}$를 미분하면 항이 둘 나옵니다. $a''$이 들어 있는 항을 처리하려면 양변에 무엇을 곱하면 좋을까요?
:::

:::proof
**1.** (i) $\psi(\varphi(a')) = \psi(\varphi(a)') = \psi(\varphi(a))'$이다. $\varphi$가 미분 동형사상이고 $x = \varphi(a)$이면 $\varphi^{-1}(x') = \varphi^{-1}(\varphi(a')) = a' = \varphi^{-1}(x)'$이다.

(ii) $\varphi(R_0)$은 $1$을 원소로 갖는 $R_1$의 부분환이고 $\varphi(a)' = \varphi(a') \in \varphi(R_0)$이다. $c' = 0$이면 $\varphi(c)' = \varphi(0) = 0$이다. $\varphi$가 미분 동형사상이면 $\varphi^{-1}$에도 같은 것을 쓴다. $R$과 $R_1$이 체이면 $\varphi(1) = 1$이므로 [[extension-field|확대체]]의 (3)에 의해 $\varphi$는 단사이고 $\varphi(R)$은 부분체이다.

(iv) $a$를 $\varphi(a')$으로 보내는 함수와 $\varphi(a)'$으로 보내는 함수는 둘 다 $\varphi$를 따르는 미분이므로 환의 미분의 (7)의 (i)이다. 체이면 [[subfield|부분체]]의 (1)에 의해 부분체이다.

(iii) 두 준동형의 값이 같은 원소의 집합은 $1$을 원소로 갖는 부분환이다. $\varphi(a) = \psi(a)$이면 $\varphi(a') = \varphi(a)' = \psi(a)' = \psi(a')$이다. 체이면 [[automorphism-group-of-extension|확대의 자기동형군]]의 (4)의 (i)에 의해 부분체이다.

**2.** (i) $L$은 $K$와 $A$를 포함하는 $L$의 미분 부분체이므로 그런 미분 부분체의 모임은 비어 있지 않다. 그 교집합은 부분체의 (1)의 조건을 만족하고 미분에 닫혀 있으며, 모임의 모든 것에 포함된다.

(ii) 환의 미분의 (7)의 (ii)에 의해 $\{x \in F : x' \in F\}$는 $L$의 부분체이다. $K$가 미분 부분체이므로 이것은 $K$를 포함하고, 가정에 의해 $A$를 포함한다. $F$가 가장 작으므로 이것은 $F$이고 $F$는 미분 부분체이다. (i)의 것은 $K$와 $A$를 포함하는 부분체이므로 $F$를 포함하고, $F$는 미분 부분체이므로 (i)의 것을 포함한다.

**3.** (i) $a + I = b + I$이면 $a - b \in I$이고 $a' - b' = (a - b)' \in I$이므로 $a' + I = b' + I$이다. 따라서 $a + I$를 $a' + I$로 보내는 함수가 정해진다. 이 함수가 미분이라는 것은 $R$에서의 두 등식의 잉여류를 취한 것이다. $I$가 진아이디얼이므로 $R/I$는 단위원을 갖는 가환환이다. $a$를 $a + I$로 보내는 함수가 미분 준동형이라는 조건이 바로 $(a + I)' = a' + I$이므로 미분은 하나뿐이다.

(ii) $\varphi(a) = 0$이면 $\varphi(a') = 0' = 0$이고, $\varphi(1) = 1 \ne 0$이므로 $\operatorname{Ker} \varphi$는 진아이디얼이다. 뒤의 두 함수는 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (1)과 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 환 준동형과 환 동형사상이고, $a' + I$를 $\varphi(a') = \varphi(a)'$으로 보내므로 미분과 교환한다. $I \subseteq \operatorname{Ker} \varphi$이면 $I$도 진아이디얼이다.

(iii) 첫 집합 $I_1$은 $R$에서 $R_1$을 거쳐 몫환 $R_1/J$로 가는 환 준동형의 핵이므로 아이디얼이다. $\varphi(a) \in J$이면 $\varphi(a') = \varphi(a)' \in J$이다. $\varphi$가 전사이면 $\varphi(I)$는 아이디얼이고([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)), $a \in I$이면 $\varphi(a)' = \varphi(a') \in \varphi(I)$이다.

**4.** (i) $a \in I$, $b \in J$이면 $(a + b)' = a' + b' \in I + J$이다. 교집합의 원소의 미분은 모임의 모든 아이디얼에 속한다. 비어 있지 않은 모임의 교집합이 아이디얼이라는 것은 아이디얼의 (1)의 조건을 모임의 아이디얼마다 확인하면 된다.

(ii) $I$의 원소는 $x = \sum_{j=1}^{n} a_jr_j$의 꼴이고 $x' = \sum_{j=1}^{n} (a_jr_j' + a_j'r_j) \in I$이다. $c' = 0 \in cR$이므로 $cR$에 쓸 수 있다.

**5.** $a \in \operatorname{rad} I$이고 $n \ge 1$, $a^n \in I$라 하자. $0 \le k \le n$인 모든 정수 $k$에서 $x_k = a^{n-k}(a')^{2k} \in I$라는 것을 $k$에 대한 귀납법으로 보인다. $x_0 = a^n \in I$이다. $k < n$이고 $x_k \in I$라 하자. $k \ge 1$이면
$$
\begin{aligned}
x_k' &= (n - k) \cdot a^{n-k-1}(a')^{2k+1} \\
&\quad + 2k \cdot a^{n-k}(a')^{2k-1}a''
\end{aligned}
$$
이고 $I$가 미분 아이디얼이므로 $x_k' \in I$이다. $a'$을 곱하면
$$
a'x_k' = (n - k) \cdot x_{k+1} + 2k \cdot x_ka''
$$
이다. $k = 0$이면 $a'x_0' = n \cdot x_1$이므로 같은 식이 성립한다. $a'x_k'$과 $x_ka''$이 $I$에 속하므로 $(n - k) \cdot x_{k+1} \in I$이고, $(n - k) \cdot 1$이 가역원이므로 $x_{k+1} \in I$이다.

$k = n$이면 $(a')^{2n} \in I$이고 $2n \ge 1$이므로 $a' \in \operatorname{rad} I$이다. $\operatorname{rad} I$가 아이디얼이라는 것은 아이디얼의 근기의 (1)이다. 마지막 주장은 $I = \{0\}$인 경우이다.
:::

## 예시와 반례

:::example[부정원 하나로 확인하는 미분 준동형]
$k$가 체이고 $k[X]$에 $f$를 $f'$으로 보내는 미분을 줍시다. $c \in k$일 때 $f$를 $f(X + c)$로 보내는 환 준동형은 상수를 고정하고 $X$를 $X + c$로 보냅니다. $X' = 1$과 $(X + c)' = 1$이 같으므로 (1)의 (iv)에 의해 이 함수는 미분 준동형입니다. 상수와 $X$를 원소로 갖는 부분환은 $k[X]$ 전체이기 때문입니다.
:::

:::example[몫으로 지수함수의 관계 넣기]
$R = \mathbb{Q}[X, Y]$에 $X' = X$, $Y' = -Y$이고 유리수는 상수인 미분을 줍시다. $(XY)' = XY - XY = 0$이므로 $XY - 1$은 상수이고, (4)의 (ii)에 의해 $I = (XY - 1)R$은 미분 아이디얼입니다. $X = 1$, $Y = 1$을 대입하면 $I$의 원소는 모두 $0$이 되므로 $1 \notin I$입니다. 몫환 $R/I$에서 $Y$의 잉여류는 $X$의 잉여류의 역원이고, $e^x$와 $e^{-x}$처럼 미분됩니다.
:::

:::counterexample[미분 아이디얼이 아닌 아이디얼]
$\mathbb{Q}[X]$에 $f$를 $f'$으로 보내는 미분을 주면 $I = X\,\mathbb{Q}[X]$는 미분 아이디얼이 아닙니다. $X' = 1 \notin I$입니다. 이 미분환의 미분 아이디얼은 $\{0\}$과 전체뿐입니다. $0$이 아닌 원소를 그 차수만큼 미분하면 $0$이 아닌 상수가 되기 때문입니다.
:::

:::counterexample[자연수로 나눌 수 없을 때의 근기]
$p$가 소수이고 $F$가 표수가 $p$인 체라 합시다. $F[X]$에 $f$를 $f'$으로 보내는 미분을 주면 $(X^p)' = 0$이므로 $I = X^pF[X]$는 미분 아이디얼입니다. 그러나 $\operatorname{rad} I$는 $X$를 원소로 갖는 진아이디얼이고 $X' = 1$이므로 미분 아이디얼이 아닙니다.
:::

## 확인 질문

:::check[미분체의 미분 아이디얼에는 어떤 것이 있는가?]
$\{0\}$과 전체뿐입니다. 체의 아이디얼이 이 둘뿐이고, 둘 다 미분 아이디얼입니다.
:::

:::check[a 를 a + I 로 보내는 함수 R → R/I 에서 R 의 상수가 아닌 원소가 상수로 갈 수 있는가?]
갈 수 있습니다. $a' \in I$이면 $(a + I)' = 0$입니다. 예컨대 $\mathbb{Q}[X, Y]$에 $X' = Y$, $Y' = 0$인 미분을 주면 $Y$로 생성한 아이디얼은 미분 아이디얼이고, 몫환에서 $X$의 잉여류는 상수입니다.
:::
