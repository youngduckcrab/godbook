---
title: 외대수
title_en: Exterior Algebra
aliases: [외대수, 외대수의 보편 성질, 외거듭제곱의 곱, exterior algebra, Grassmann algebra]
kind: theorem
field: ring-theory
msc: ["15A75", "13C05"]
level: undergrad
summary: "외거듭제곱을 모든 차수에 걸쳐 모으고 이어 붙이기를 곱셈으로 하면 외대수가 된다. 1차 원소의 제곱은 0 이고, k차와 l차의 원소를 맞바꾸면 k와 l이 둘 다 홀수일 때만 부호가 바뀐다. 홀수 차 원소의 제곱은 0 이지만 짝수 차 원소의 제곱은 0 이 아닐 수 있다. 제곱이 0 인 값을 갖는 준동형은 외대수로 정확히 한 가지로 넓혀진다. 유한생성 가군의 외대수는 유한생성 가군이고, 전사 준동형이 주는 사상의 핵도 구한다."
requires: [number-of-subsets-of-given-size, ring-homomorphism, ideal, matrix-over-a-ring, determinant-function-over-a-commutative-ring, wedge-product, wedge-product-properties, module, module-homomorphism, kernel-and-image-of-module-homomorphism, generated-submodule, bilinear-map-of-modules, tensor-product-of-modules, tensor-power-of-a-module, tensor-algebra, exterior-power-of-a-module]
proof: full
sources:
  - ref: stacks-project-algebra
    loc: "Tensor algebra 절(Section 00DM)의 외대수의 정의, algebra.tex:2191–2202"
    checked: original
    note: "출처는 외대수를 텐서 대수를 x ⊗ x 가 생성한 양쪽 아이디얼로 나눈 것으로 정하고, 곱셈이 'graded commutative' 라는 것을 1차 원소 둘의 식 x ∧ y = − y ∧ x 로 적는다. 이 항목은 외거듭제곱을 모은 것에 곱셈을 주고 나서 그 아이디얼로 나눈 몫과 같음을 (1)의 (iii)에서 보인다."
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "4장 4절, 외대수의 보편 성질의 그림, p.194"
    checked: original
    note: "출처는 모든 x 에서 ψ(x) × ψ(x) = 0 인 선형사상 ψ : M → B 가 결합적인 대수의 준동형으로 하나로 넓혀진다는 것을 그림으로 적는다. (3)이 그것이다."
  - ref: mathlib4-modules
    loc: "Mathlib/LinearAlgebra/ExteriorPower/Basic.lean, ιMulti (Basic.lean:53)"
    checked: original
    note: "출처는 외거듭제곱을 외대수 안의 부분가군으로 두고, 원소의 열을 외대수에서의 곱으로 보내는 교대 사상을 정한다. 이 항목은 거꾸로 외거듭제곱에서 외대수를 만든다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$가 [[module|가군]]의 뜻에서 단위원을 갖는 가환환이고 $M$, $N$이 $R$-가군이라 하자. $R$-준동형은 [[module-homomorphism|가군 준동형]]의 것, $\operatorname{Ker}$는 [[kernel-and-image-of-module-homomorphism|가군 준동형의 핵과 상]]의 것이고, 유한생성은 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 것이다. 환 준동형은 [[ring-homomorphism|환 준동형]]의 것, 아이디얼은 [[ideal|아이디얼]]의 것, 쌍선형사상은 [[bilinear-map-of-modules|가군의 쌍선형사상]]의 것, 부분집합이 생성한 부분가군은 [[tensor-product-of-modules|가군의 텐서곱]]의 것이다. $M^k$와 $\mathsf{T}^k(M)$은 [[tensor-power-of-a-module|여러 자리 선형사상과 텐서 거듭제곱]]의 것이고, $R$-대수와 $R$-대수 준동형, 열의 직합 $\bigoplus_{k \ge 0}$과 $\iota_k$, 텐서 대수 $\mathsf{T}(M)$은 [[tensor-algebra|텐서 대수]]의 것이다. 외거듭제곱 $\bigwedge^k M = \bigwedge^k_R M$, $\pi_k$, $x_1 \wedge \cdots \wedge x_k$, 번호로 고른 원소 $x_I$, $\bigwedge^k \varphi$, 교대 사상은 [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 것이다. 아래에서 $k$, $l$, $m$, $n$은 $0$ 이상인 정수이다.

**외대수.** $R$-가군
$$
\textstyle\bigwedge_R M = \bigoplus_{k \ge 0} \bigwedge^k_R M
$$
을 (1)의 곱셈으로 $R$-대수로 본 것을 $M$의 **외대수**(exterior algebra)라 하고, $\bigwedge M$으로 줄여 쓴다. $\omega \in \bigwedge^k M$과 $\eta \in \bigwedge^l M$에 대하여 $\iota_{k+l}(\omega \wedge \eta) = \iota_k(\omega)\iota_l(\eta)$인, (1)의 (i)의 원소를 $\omega \wedge \eta \in \bigwedge^{k+l} M$으로 쓴다. [[wedge-product|쐐기곱]]에서 교대형식 사이의 연산에도 $\wedge$를 쓰지만, 거기의 $\alpha \wedge \beta$는 함수이다.

다음이 성립한다.

1. (곱셈)
   - (i) 모든 $x \in M^k$, $y \in M^l$에서 $(x_1 \wedge \cdots \wedge x_k,\ y_1 \wedge \cdots \wedge y_l)$을
     $$
     x_1 \wedge \cdots \wedge x_k \wedge y_1 \wedge \cdots \wedge y_l
     $$
     로 보내는 쌍선형사상 $\bigwedge^k M \times \bigwedge^l M \to \bigwedge^{k+l} M$이 정확히 하나 있다. $(\omega, \eta)$에서의 값을 $\omega \wedge \eta$로 쓴다.
   - (ii) $R$-가군 $\bigwedge M$ 위에, 모든 $k$, $l$과 $\omega \in \bigwedge^k M$, $\eta \in \bigwedge^l M$에서 $\iota_k(\omega)\iota_l(\eta) = \iota_{k+l}(\omega \wedge \eta)$인 쌍선형사상 $\bigwedge M \times \bigwedge M \to \bigwedge M$이 정확히 하나 있다. 이것을 곱셈으로 하여 $\bigwedge M$은 단위원이 $\iota_0(1)$이고 구조 사상이 $\iota_0$인 $R$-대수이다. $\iota_0$은 단사이고, $\iota_1(x_1) \cdots \iota_1(x_k) = \iota_k(x_1 \wedge \cdots \wedge x_k)$이다. 특히 $\zeta \in \bigwedge^m M$이면 $(\omega \wedge \eta) \wedge \zeta = \omega \wedge (\eta \wedge \zeta)$이고, $r \in R = \bigwedge^0 M$이면 $r \wedge \omega = r\omega = \omega \wedge r$이다.
   - (iii) $\pi(t)_k = \pi_k(t_k)$로 정한 함수 $\pi : \mathsf{T}(M) \to \bigwedge M$은 전사인 $R$-대수 준동형이다. 그 핵은 $x \in M$에 대한 $\iota_1(x)\iota_1(x)$를 모두 품는 $\mathsf{T}(M)$의 가장 작은 아이디얼이다.
2. (순서 바꾸기와 제곱) $\omega \in \bigwedge^k M$, $\eta \in \bigwedge^l M$이라 하자.
   - (i) $\omega \wedge \eta = (-1)^{kl}\, \eta \wedge \omega$이다. 여기서 $(-1)^{kl}$은 $R$의 원소 $-1$의 거듭제곱이다. 특히 $k$나 $l$이 짝수이면 $\omega \wedge \eta = \eta \wedge \omega$이다.
   - (ii) $k$가 홀수이면 $\omega \wedge \omega = 0$이다. 특히 $x \in M$이면 $x \wedge x = 0$이다.
   - (iii) $k$가 짝수이면 $\omega \wedge \omega \ne 0$일 수 있다. $R = \mathbb{Z}$, $M = \mathbb{Z}^4$이고 $e_1, \dots, e_4$가 [[matrix-over-a-ring|가환환 위의 행렬]]의 것일 때 $\omega = e_1 \wedge e_2 + e_3 \wedge e_4 \in \bigwedge^2 M$이면
     $$
     \begin{aligned}
     \omega \wedge \omega &= 2\, e_1 \wedge e_2 \wedge e_3 \wedge e_4 \\
     &\ne 0
     \end{aligned}
     $$
     이다.
3. (보편 성질) $A$가 $R$-대수이고 $f : M \to A$가 모든 $x \in M$에서 $f(x)f(x) = 0$인 $R$-준동형이면, $\hat{f} \circ \iota_1 = f$인 $R$-대수 준동형 $\hat{f} : \bigwedge M \to A$가 정확히 하나 있다. 모든 $x \in M^k$에서 $\hat{f}\bigl(\iota_k(x_1 \wedge \cdots \wedge x_k)\bigr) = f(x_1) \cdots f(x_k)$이다. 거꾸로 $g : \bigwedge M \to A$가 $R$-대수 준동형이면 $f = g \circ \iota_1$은 모든 $x \in M$에서 $f(x)f(x) = 0$인 $R$-준동형이다.
4. (유한생성) $x_1, \dots, x_n$이 $M$을 생성하면, $\{1, \dots, n\}$의 부분집합 $I$마다 하나씩 있는 $2^n$개의 $\iota_{|I|}(x_I)$가 $R$-가군 $\bigwedge M$을 생성한다. 따라서 $M$이 유한생성이면 $\bigwedge M$은 유한생성 $R$-가군이다. $M$이 영가군이면 $\iota_0 : R \to \bigwedge M$은 전단사이다.
5. (준동형) $\varphi : M \to N$이 $R$-준동형이라 하자.
   - (i) $\bigwedge^k \varphi$를 성분마다 쓴 $\bigwedge \varphi : \bigwedge M \to \bigwedge N$은 $M$의 원소 $x$마다 $\iota_1(x)$를 $\iota_1(\varphi(x))$로 보내는 하나뿐인 $R$-대수 준동형이다. 따라서 $\omega \in \bigwedge^k M$, $\eta \in \bigwedge^l M$이면
     $$
     \begin{aligned}
     &\textstyle\bigwedge^{k+l} \varphi\,(\omega \wedge \eta) \\
     &\quad = \textstyle\bigwedge^k \varphi\,(\omega) \wedge \bigwedge^l \varphi\,(\eta)
     \end{aligned}
     $$
     이다. 항등함수에는 항등함수가, 합성에는 합성이 대응한다.
   - (ii) $\varphi$가 전사이고 $K = \operatorname{Ker} \varphi$라 하자. $k \ge 1$이면 $\bigwedge^k \varphi$는 전사이고, 그 핵은 $x_1 \in K$, $x_2, \dots, x_k \in M$인 $x_1 \wedge x_2 \wedge \cdots \wedge x_k$ 전체가 생성한다. $\bigwedge \varphi$도 전사이고, 그 핵은 $\iota_1(K)$를 포함하는 $\bigwedge M$의 가장 작은 아이디얼이다.
:::

:::english
Let $R$ be a commutative ring with identity in the sense of modules, and let $M$, $N$ be $R$-modules. $R$-homomorphisms are those of module homomorphisms, $\operatorname{Ker}$ is that of the kernel and image of a module homomorphism, and finitely generated is that of generated submodules. Ring homomorphisms, ideals, and bilinear maps are those of the items on them, and the submodule generated by a subset is that of the tensor product of modules. $M^k$ and $\mathsf{T}^k(M)$ are those of multilinear maps and tensor powers, and $R$-algebras, $R$-algebra homomorphisms, the direct sum $\bigoplus_{k \ge 0}$ of a sequence, $\iota_k$, and the tensor algebra $\mathsf{T}(M)$ are those of the tensor algebra. The exterior power $\bigwedge^k M = \bigwedge^k_R M$, $\pi_k$, $x_1 \wedge \cdots \wedge x_k$, the elements $x_I$ selected by indices, $\bigwedge^k \varphi$, and alternating maps are those of alternating maps and exterior powers. Below, $k$, $l$, $m$, $n$ are integers with value at least $0$.

**The exterior algebra.** The $R$-module
$$
\textstyle\bigwedge_R M = \bigoplus_{k \ge 0} \bigwedge^k_R M,
$$
regarded as an $R$-algebra with the multiplication of (1), is called the **exterior algebra** of $M$ and is written $\bigwedge M$ for short. For $\omega \in \bigwedge^k M$ and $\eta \in \bigwedge^l M$ we write $\omega \wedge \eta \in \bigwedge^{k+l} M$ for the element of (1)(i), which satisfies $\iota_{k+l}(\omega \wedge \eta) = \iota_k(\omega)\iota_l(\eta)$. The symbol $\wedge$ is also used for the operation between alternating forms in the item on the wedge product, but $\alpha \wedge \beta$ there is a function.

The following hold.

1. (Multiplication)
   - (i) There is exactly one bilinear map $\bigwedge^k M \times \bigwedge^l M \to \bigwedge^{k+l} M$ sending $(x_1 \wedge \cdots \wedge x_k,\ y_1 \wedge \cdots \wedge y_l)$ to
     $$
     x_1 \wedge \cdots \wedge x_k \wedge y_1 \wedge \cdots \wedge y_l
     $$
     for all $x \in M^k$, $y \in M^l$. Its value at $(\omega, \eta)$ is written $\omega \wedge \eta$.
   - (ii) On the $R$-module $\bigwedge M$ there is exactly one bilinear map $\bigwedge M \times \bigwedge M \to \bigwedge M$ with $\iota_k(\omega)\iota_l(\eta) = \iota_{k+l}(\omega \wedge \eta)$ for all $k$, $l$ and all $\omega \in \bigwedge^k M$, $\eta \in \bigwedge^l M$. With it as multiplication, $\bigwedge M$ is an $R$-algebra with identity $\iota_0(1)$ and structure map $\iota_0$. The map $\iota_0$ is injective, and $\iota_1(x_1) \cdots \iota_1(x_k) = \iota_k(x_1 \wedge \cdots \wedge x_k)$. In particular, $(\omega \wedge \eta) \wedge \zeta = \omega \wedge (\eta \wedge \zeta)$ for $\zeta \in \bigwedge^m M$, and $r \wedge \omega = r\omega = \omega \wedge r$ for $r \in R = \bigwedge^0 M$.
   - (iii) The function $\pi : \mathsf{T}(M) \to \bigwedge M$ defined by $\pi(t)_k = \pi_k(t_k)$ is a surjective $R$-algebra homomorphism. Its kernel is the smallest ideal of $\mathsf{T}(M)$ containing $\iota_1(x)\iota_1(x)$ for all $x \in M$.
2. (Changing the order, and squares) Let $\omega \in \bigwedge^k M$ and $\eta \in \bigwedge^l M$.
   - (i) $\omega \wedge \eta = (-1)^{kl}\, \eta \wedge \omega$. Here $(-1)^{kl}$ is a power of the element $-1$ of $R$. In particular, if $k$ or $l$ is even, then $\omega \wedge \eta = \eta \wedge \omega$.
   - (ii) If $k$ is odd, then $\omega \wedge \omega = 0$. In particular, $x \wedge x = 0$ for $x \in M$.
   - (iii) If $k$ is even, $\omega \wedge \omega \ne 0$ is possible. Let $R = \mathbb{Z}$, $M = \mathbb{Z}^4$, and let $e_1, \dots, e_4$ be those of matrices over a commutative ring. If $\omega = e_1 \wedge e_2 + e_3 \wedge e_4 \in \bigwedge^2 M$, then
     $$
     \begin{aligned}
     \omega \wedge \omega &= 2\, e_1 \wedge e_2 \wedge e_3 \wedge e_4 \\
     &\ne 0.
     \end{aligned}
     $$
3. (Universal property) If $A$ is an $R$-algebra and $f : M \to A$ is an $R$-homomorphism with $f(x)f(x) = 0$ for all $x \in M$, there is exactly one $R$-algebra homomorphism $\hat{f} : \bigwedge M \to A$ with $\hat{f} \circ \iota_1 = f$. For all $x \in M^k$, $\hat{f}\bigl(\iota_k(x_1 \wedge \cdots \wedge x_k)\bigr) = f(x_1) \cdots f(x_k)$. Conversely, if $g : \bigwedge M \to A$ is an $R$-algebra homomorphism, then $f = g \circ \iota_1$ is an $R$-homomorphism with $f(x)f(x) = 0$ for all $x \in M$.
4. (Finite generation) If $x_1, \dots, x_n$ generate $M$, then the $2^n$ elements $\iota_{|I|}(x_I)$, one for each subset $I$ of $\{1, \dots, n\}$, generate the $R$-module $\bigwedge M$. Hence if $M$ is finitely generated, $\bigwedge M$ is a finitely generated $R$-module. If $M$ is the zero module, $\iota_0 : R \to \bigwedge M$ is bijective.
5. (Homomorphisms) Let $\varphi : M \to N$ be an $R$-homomorphism.
   - (i) The map $\bigwedge \varphi : \bigwedge M \to \bigwedge N$ given by $\bigwedge^k \varphi$ in each component is the only $R$-algebra homomorphism sending $\iota_1(x)$ to $\iota_1(\varphi(x))$ for each $x$ in $M$. Hence
     $$
     \begin{aligned}
     &\textstyle\bigwedge^{k+l} \varphi\,(\omega \wedge \eta) \\
     &\quad = \textstyle\bigwedge^k \varphi\,(\omega) \wedge \bigwedge^l \varphi\,(\eta)
     \end{aligned}
     $$
     for $\omega \in \bigwedge^k M$, $\eta \in \bigwedge^l M$. Identity functions correspond to identity functions and compositions to compositions.
   - (ii) Let $\varphi$ be surjective and $K = \operatorname{Ker} \varphi$. If $k \ge 1$, then $\bigwedge^k \varphi$ is surjective, and its kernel is generated by all $x_1 \wedge x_2 \wedge \cdots \wedge x_k$ with $x_1 \in K$ and $x_2, \dots, x_k \in M$. The map $\bigwedge \varphi$ is also surjective, and its kernel is the smallest ideal of $\bigwedge M$ containing $\iota_1(K)$.
:::

## 직관

$x_1 \wedge \cdots \wedge x_k$와 $y_1 \wedge \cdots \wedge y_l$을 이어 붙이면 $k + l$차의 원소가 됩니다. 외대수는 이 이어 붙이기를 곱셈으로 하는 환입니다. 텐서 대수에서 관계 하나, 곧 "$1$차 원소의 제곱은 $0$"만 더한 것이라고 보아도 됩니다. 대칭 대수에서는 $xy = yx$를 관계로 넣었습니다.

제곱이 $0$이라는 조건은 $1$차 원소에 대한 것입니다. 일반 원소의 제곱은 $0$이 아닙니다. 단위원 $\iota_0(1)$의 제곱은 자기 자신이고, (2)의 (iii)처럼 $2$차 원소의 제곱도 $0$이 아닐 수 있습니다. $e_1 \wedge e_2 + e_3 \wedge e_4$를 제곱하면 $e_1 \wedge e_2 \wedge e_3 \wedge e_4$가 두 번 나오는데, $e_3 \wedge e_4$가 $e_1 \wedge e_2$를 지나가며 부호를 네 번 바꾸므로 둘은 상쇄되지 않고 더해집니다.

부호 $(-1)^{kl}$도 세어 보면 나옵니다. $y_1, \dots, y_l$을 하나씩 $x_1, \dots, x_k$의 앞으로 옮기면 하나마다 $k$번 자리를 바꾸므로 모두 $kl$번입니다. 그래서 짝수 차 원소는 모든 원소와 교환되고, 부호가 바뀌는 것은 둘 다 홀수 차일 때뿐입니다.

미분형식에서 만난 [[wedge-product-properties|쐐기곱의 성질]]의 (2), (3), (4)는 이 항목의 (2)와 같은 모양입니다. 거기에서는 $\mathbb{R}^n$ 위의 교대형식이라는 함수들을 곱했고, 여기에서는 가군의 원소로 만든 기호를 곱합니다.

## 증명

:::idea
이웃한 두 항이 같은 순수 텐서는 앞뒤에 무엇을 이어 붙여도 이웃한 두 항이 같다. 그래서 텐서 대수를 차수별로 나눈 몫에 곱셈이 생긴다. 나머지는 $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소에서 확인하고 쌍선형으로 넓힌다.
:::

:::hint
(2)의 (ii)에서 $\omega = \sum_a \omega_a$를 $x_1 \wedge \cdots \wedge x_k$ 꼴의 합으로 쓰고 $\omega \wedge \omega$를 펼친다. $a \ne b$인 두 항 $\omega_a \wedge \omega_b$와 $\omega_b \wedge \omega_a$를 더하면 무엇이 되는가?
:::

:::hint
(5)의 (ii)에서 $z = \pi_k(t)$가 핵에 속하면 $\mathsf{T}^k(\varphi)(t) \in E_k(N)$이다. $t$를 $E_k(M)$의 원소만큼 고쳐 $\mathsf{T}^k(\varphi)$의 핵에 넣을 수 있는가?
:::

:::proof
**(1)** $E_k = E_k(M)$이 텐서 대수의 (7)의 가정을 만족함을 보인다. $E_0(M) = \{0\}$이다. 같은 번호의 (i)에 의해 $E_k(M)$의 생성원 $g$와 순수 텐서 $y_1 \otimes \cdots \otimes y_l$에서만 확인하면 되고, $k \le 1$이면 확인할 것이 없다. $g$는 이웃한 두 항이 같은 열의 순수 텐서이고, $y_1 \otimes \cdots \otimes y_l$을 왼쪽이나 오른쪽에 이어 붙이면 역시 이웃한 두 항이 같은 길이 $k + l$인 열의 순수 텐서이다. 이것은 $E_{k+l}(M)$에 속한다.

그러므로 텐서 대수의 (7)의 (ii)에 의해 $\bigwedge M$에는 $\pi$가 $R$-대수 준동형이 되게 하는 $R$-대수의 곱셈이 있고, 단위원은 $\iota_0(1)$, 구조 사상은 단사인 $\iota_0$이다. $\pi$는 전사이고 그 핵은 모든 $k$에서 $t_k \in E_k(M)$인 $t$ 전체이다. $\mathsf{T}(M)$에서 $\iota_k(x_1 \otimes \cdots \otimes x_k)\iota_l(y_1 \otimes \cdots \otimes y_l) = \iota_{k+l}(x_1 \otimes \cdots \otimes x_k \otimes y_1 \otimes \cdots \otimes y_l)$이므로 $\pi$를 적용하면
$$
\begin{aligned}
&\iota_k(x_1 \wedge \cdots \wedge x_k)\,\iota_l(y_1 \wedge \cdots \wedge y_l) \\
&\ = \iota_{k+l}(x_1 \wedge \cdots \wedge x_k \wedge y_1 \wedge \cdots \wedge y_l)
\end{aligned}
$$
이다.

(i) 이 곱셈은 쌍선형사상이고, 위의 식에 의해 $\iota_k(\omega)\iota_l(\eta)$는 언제나 $\iota_{k+l}(\bigwedge^{k+l} M)$에 속한다. $(\omega, \eta)$를 $\iota_k(\omega)\iota_l(\eta)$의 $k + l$차 성분으로 보내는 함수가 조건을 만족하는 쌍선형사상이다. $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소가 $\bigwedge^k M$을, $y_1 \wedge \cdots \wedge y_l$ 꼴의 원소가 $\bigwedge^l M$을 생성하므로 가군의 쌍선형사상의 (4)에 의해 하나뿐이다.

(ii) $\iota_k(\omega)$ 꼴의 원소가 $\bigwedge M$을 생성하므로 그런 쌍선형사상은 하나뿐이고, 위의 곱셈이 그것이다. $\iota_1(x_1) \cdots \iota_1(x_k)$에 관한 등식은 텐서 대수의 (3)의 (iii)의 등식에 $\pi$를 쓴 것이다. 나머지 두 등식은 $\bigwedge M$에서의 결합법칙과 텐서 대수의 (1)의 (i)이고, $\iota_{k+l+m}$과 $\iota_k$가 단사이므로 성립한다.

(iii) 핵은 $\iota_1(x)\iota_1(x) = \iota_2(x \otimes x)$를 모두 품는 아이디얼이다. $J$도 그런 아이디얼이라 하자. $x_i = x_{i+1}$인 $x \in M^k$에서 $\iota_k(x_1 \otimes \cdots \otimes x_k)$는 $\iota_1(x_i)\iota_1(x_i)$의 왼쪽에 $\iota_1(x_1) \cdots \iota_1(x_{i-1})$을, 오른쪽에 $\iota_1(x_{i+2}) \cdots \iota_1(x_k)$를 곱한 것이므로 $J$에 속한다. $J$는 $R$-부분가군이고 이 원소들이 핵을 생성하므로 핵은 $J$에 포함된다.

**(2)** (i) 양쪽이 $(\omega, \eta)$의 쌍선형사상이므로 $\omega = x_1 \wedge \cdots \wedge x_k$, $\eta = y_1 \wedge \cdots \wedge y_l$일 때 보이면 된다(가군의 쌍선형사상의 (4)). $k = 0$이거나 $l = 0$이면 (1)의 (ii)이다. $k, l \ge 1$이면 $x_1 \wedge \cdots \wedge x_k \wedge y_1 \wedge \cdots \wedge y_l$에서 $y_1$을 바로 앞의 항과 차례로 $k$번 맞바꾸어 맨 앞으로 옮기고, 이어서 $y_2$를 $k$번 맞바꾸어 $y_1$ 바로 뒤로 옮기는 일을 $y_l$까지 한다. 맞바꿈은 모두 $kl$번이고 교대 사상과 외거듭제곱의 (1)의 (ii)에 의해 한 번마다 $-1$이 곱해진다. 결과는 $y_1 \wedge \cdots \wedge y_l \wedge x_1 \wedge \cdots \wedge x_k$이다.

(ii) $k \ge 1$이므로 $\omega$는 $x_1 \wedge \cdots \wedge x_k$ 꼴의 원소 $\omega_1, \dots, \omega_p$의 합이다(스칼라는 첫 항에 곱해 넣는다). $\omega_a \wedge \omega_a$에는 같은 항이 두 번 나오므로 $0$이고, $a \ne b$이면 $k^2$이 홀수이므로 (i)에 의해 $\omega_a \wedge \omega_b + \omega_b \wedge \omega_a = 0$이다. 따라서
$$
\begin{aligned}
\omega \wedge \omega &= \sum_{a=1}^{p} \omega_a \wedge \omega_a \\
&\quad + \sum_{a < b} (\omega_a \wedge \omega_b + \omega_b \wedge \omega_a) \\
&= 0
\end{aligned}
$$
이다.

(iii) $\omega_1 = e_1 \wedge e_2$, $\omega_2 = e_3 \wedge e_4$라 하면 $\omega_1 \wedge \omega_1 = \omega_2 \wedge \omega_2 = 0$이고 (i)에 의해 $\omega_2 \wedge \omega_1 = \omega_1 \wedge \omega_2$이므로 $\omega \wedge \omega = 2\,\omega_1 \wedge \omega_2$이다. $(\mathbb{Z}^4)^4$의 원소 $(v_1, \dots, v_4)$를 $i$번째 행이 $v_i$인 행렬의 행렬식으로 보내는 함수는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]의 (4)에 의해 교대 사상이고, $(e_1, \dots, e_4)$에서의 값은 $1$이다. 교대 사상과 외거듭제곱의 (2)의 (ii)가 주는 준동형 $\bigwedge^4 M \to \mathbb{Z}$는 $\omega \wedge \omega$를 $2$로 보내므로 $\omega \wedge \omega \ne 0$이다.

**(3)** 유일성은 $\iota_k(x_1 \wedge \cdots \wedge x_k) = \iota_1(x_1) \cdots \iota_1(x_k)$가 $\bigwedge M$을 생성한다는 데서 나온다. 텐서 대수의 (4)가 주는 $R$-대수 준동형을 $F : \mathsf{T}(M) \to A$라 하면, $F$는 $\iota_1(x)\iota_1(x)$를 $f(x)f(x) = 0$으로 보낸다. $\operatorname{Ker} F$는 아이디얼이므로 (1)의 (iii)에 의해 $\operatorname{Ker} \pi \subseteq \operatorname{Ker} F$이고, 텐서 대수의 (7)의 (iii)이 $\hat{f} \circ \pi = F$인 $R$-대수 준동형 $\hat{f} : \bigwedge M \to A$를 준다. 값의 식은 $F$의 값의 식이다. 거꾸로 $g$가 $R$-대수 준동형이면 $g(\iota_1(x))g(\iota_1(x)) = g(\iota_2(x \wedge x)) = 0$이다.

**(4)** 교대 사상과 외거듭제곱의 (3)의 (ii)에 의해 $k \le n$이면 원소가 $k$개인 $I$에 대한 $x_I$가 $\bigwedge^k M$을 생성하고, $k > n$이면 $\bigwedge^k M$은 영가군이다. $\bigwedge M$의 원소는 $\iota_k(t_k)$의 유한 합이므로 앞의 말이 성립한다. $\{1, \dots, n\}$의 부분집합은 [[number-of-subsets-of-given-size|원소의 개수를 정한 부분집합의 개수]]의 (3)에 의해 $2^n$개이다. $M$이 영가군이면 $k \ge 1$인 모든 $k$에서 $\bigwedge^k M$이 영가군이므로 $\iota_0$은 전사이고, (1)에 의해 단사이다.

**(5)** (i) $f = \iota_1 \circ \varphi : M \to \bigwedge N$은 $f(x)f(x) = \iota_2(\varphi(x) \wedge \varphi(x)) = 0$이므로 (3)에 의해 조건을 만족하는 $R$-대수 준동형이 정확히 하나 있고, 이것은 $\iota_k(x_1 \wedge \cdots \wedge x_k)$를 $\iota_k(\varphi(x_1) \wedge \cdots \wedge \varphi(x_k))$로 보내므로 $\bigwedge^k \varphi$를 성분마다 쓴 것과 같다. 나머지는 대수 준동형이라는 것과 유일성에서 나온다.

(ii) $\bigwedge^k \varphi$가 전사라는 것은 교대 사상과 외거듭제곱의 (4)의 (ii)이다. $x_1 \in K$인 $x_1 \wedge \cdots \wedge x_k$ 전체가 생성한 부분가군을 $L$이라 하자. $\varphi(x_1) = 0$이면 $\varphi(x_1) \wedge \cdots \wedge \varphi(x_k) = 0$이므로 $L \subseteq \operatorname{Ker} \bigwedge^k \varphi$이다. $z \in \operatorname{Ker} \bigwedge^k \varphi$이고 $z = \pi_k(t)$라 하자. $\mathsf{T}^k(\varphi)(t)$의 $\bigwedge^k N$에서의 류가 $0$이므로 $\mathsf{T}^k(\varphi)(t) \in E_k(N)$이고, 같은 (4)의 (ii)에 의해 $\mathsf{T}^k(\varphi)(t') = \mathsf{T}^k(\varphi)(t)$인 $t' \in E_k(M)$이 있다. 그러면 $z = \pi_k(t - t')$이고 $t - t' \in \operatorname{Ker} \mathsf{T}^k(\varphi)$이다. 텐서 거듭제곱의 (4)의 (iii)에 의해 $t - t'$은 어떤 $j$에서 $x_j \in K$인 순수 텐서의 $R$-일차결합이다. 그런 $x$에서 $x_j$를 맨 앞의 항과 맞바꾸면 $x_1 \wedge \cdots \wedge x_k$는 그대로이거나 부호가 바뀌므로 $L$에 속한다. 따라서 $z \in L$이다.

$\bigwedge \varphi$는 성분마다 전사이므로 전사이고($\bigwedge^0 \varphi$는 항등함수이다), 그 핵은 모든 $k$에서 $k$차 성분이 $\operatorname{Ker} \bigwedge^k \varphi$에 속하는 원소 전체이며(텐서 대수의 (2)의 (iii)) $\iota_1(K)$를 포함하는 아이디얼이다. $J$가 $\iota_1(K)$를 포함하는 아이디얼이면, $x_1 \in K$일 때 $\iota_k(x_1 \wedge \cdots \wedge x_k) = \iota_1(x_1)\iota_{k-1}(x_2 \wedge \cdots \wedge x_k) \in J$이므로 $J$는 이 핵을 포함한다.
:::

## 예시와 반례

:::example[$M = R$인 경우]
$R$는 순환 가군이므로 $k \ge 2$이면 $\bigwedge^k R = 0$이고, $\bigwedge R$의 원소는 $\iota_0(a) + \iota_1(b)$($a, b \in R$)로 꼭 한 가지로 쓰입니다. 곱은
$$
\begin{aligned}
&\bigl(\iota_0(a) + \iota_1(b)\bigr)\bigl(\iota_0(a') + \iota_1(b')\bigr) \\
&\quad = \iota_0(aa') + \iota_1(ab' + a'b)
\end{aligned}
$$
입니다. $\varepsilon = \iota_1(1)$로 쓰면 $\varepsilon^2 = 0$인 $\varepsilon$을 $R$에 덧붙인 가환환입니다. 이와 달리 $R$의 텐서 대수와 대칭 대수에서는 $\iota_1(1)$의 거듭제곱이 하나도 $0$이 되지 않습니다.
:::

:::example[행렬로 가는 준동형]
$f : R \to M_2(R)$가 $r$을 $(1, 2)$ 성분이 $r$이고 나머지 성분이 $0$인 행렬로 보낸다고 합시다. $f(r)f(r) = 0$이므로 (3)에 의해 $R$-대수 준동형 $\hat{f} : \bigwedge R \to M_2(R)$가 생기고, 값은
$$
\hat{f}\bigl(\iota_0(a) + \iota_1(b)\bigr) = \begin{pmatrix} a & b \\ 0 & a \end{pmatrix}
$$
입니다.
:::

:::counterexample[단위원을 더한 원소의 제곱]
$x \in M$이면 $(\iota_0(1) + \iota_1(x))^2 = \iota_0(1) + 2\iota_1(x)$입니다. 제곱해도 $0$이 아니고, $\iota_0(1)$과 $\iota_1(x)$는 부호 없이 교환됩니다. (2)의 부호 규칙은 한 차수에 속하는 원소끼리의 것이므로, 여러 차수의 성분이 섞인 원소에는 성분마다 나누어 써야 합니다.
:::

:::counterexample[제곱이 0이라는 조건이 없는 준동형]
$R = \mathbb{Z}$이고 $f : \mathbb{Z} \to \mathbb{Z}$가 항등함수이면 $\hat{f} \circ \iota_1 = f$인 $R$-대수 준동형 $\hat{f} : \bigwedge \mathbb{Z} \to \mathbb{Z}$는 없습니다. 있다면 $1 = f(1)f(1) = \hat{f}(\iota_1(1)\iota_1(1)) = 0$이 됩니다. $\mathbb{Z}$-준동형 $\mathbb{Z} \to \mathbb{Z}$ 가운데 외대수로 넓혀지는 것은 영 준동형뿐입니다.
:::

## 확인 질문

:::check[$x, y, z \in M$일 때 $(x \wedge y + y \wedge z) \wedge (x \wedge y + y \wedge z)$는?]
$0$입니다. $x \wedge y + y \wedge z = (x - z) \wedge y$이므로 제곱에는 $y$가 두 번 나옵니다. $e_1 \wedge e_2 + e_3 \wedge e_4$와 달리 한 개의 $u \wedge v$로 쓸 수 있는 $2$차 원소는 제곱이 $0$입니다.
:::

:::check[$\bigwedge M$이 가환환인 것은 언제인가?]
모든 $x, y \in M$에서 $2(x \wedge y) = 0$일 때입니다. 가환환이면 $x \wedge y = y \wedge x = -x \wedge y$이므로 이 조건이 필요합니다. 거꾸로 이 조건이 있으면 $k, l \ge 1$인 $x_1 \wedge \cdots \wedge x_k \wedge y_1 \wedge \cdots \wedge y_l$에 $2$를 곱한 것이 $0$이므로, (2)의 (i)의 부호가 $-1$이어도 두 곱이 같습니다. 예를 들어 $M$이 순환 가군이거나 $R$에서 $1 + 1 = 0$이면 그렇습니다.
:::
