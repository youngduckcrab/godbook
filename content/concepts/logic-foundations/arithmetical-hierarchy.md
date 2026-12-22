---
title: 산술 위계
title_en: The Arithmetical Hierarchy
aliases: [Σ⁰ₙ-관계, Π⁰ₙ-관계, Δ⁰ₙ-관계, Σ⁰ₙ-집합, Π⁰ₙ-집합, 클리니 위계, arithmetical hierarchy, arithmetic hierarchy, Kleene hierarchy, Kleene–Mostowski hierarchy]
kind: definition
field: logic-foundations
msc: ["03D55"]
level: undergrad
summary: 재귀 관계에서 시작해 "어떤 y 가 있다"와 "모든 y 에서"를 번갈아 n 번 붙여 얻는 관계를 Σ⁰ₙ-관계와 Π⁰ₙ-관계라 하고, 둘 다인 것을 Δ⁰ₙ-관계라 한다. Σ⁰ₙ 은 "있다"로, Π⁰ₙ 은 "모든"으로 시작한다. n = 0 이면 셋 다 재귀 관계이고, 한 관계가 Σ⁰ₙ 인 것은 정확히 그 여집합이 Π⁰ₙ 일 때이다.
requires: [primitive-recursive-function, partial-functions-of-several-variables, primitive-recursive-relation, decidable-set-and-relation, power-set, string-of-symbols, recursion-theorem, halting-problem, kleene-t-predicate, kleene-normal-form-theorem]
sources:
  - ref: sep-recursive-functions
    loc: "3.6.1절 The arithmetical hierarchy, Definition 3.14, Definition 3.15 와 그 앞뒤의 설명, Theorem 3.11 뒤의 Figure 3; 3.6절 The Arithmetical and Analytical Hierarchies 머리글"
    checked: original
    note: "출처는 먼저 산술의 언어의 논리식을 Δ⁰₀(유계 양화만 쓴 것), Σ⁰₁, Π⁰₁ 로 나누고(Definition 3.14), 'the classes Σ⁰₀ and Π⁰₀ are both used as alternative names for the class Δ⁰₀' 라 한 뒤 Π⁰ₙ 논리식 앞에 ∃ 를 늘어놓은 것을 Σ⁰ₙ₊₁, Σ⁰ₙ 논리식 앞에 ∀ 를 늘어놓은 것을 Π⁰ₙ₊₁ 로 정하며(Definition 3.15), 그 논리식으로 정의되는 관계도 같은 이름으로 부른다. 이 항목은 논리식을 거치지 않고 재귀 관계에서 시작해 관계에 직접 '어떤 y' 와 '모든 y' 를 붙인다. 그래서 0단이 출처와 다르다. 출처의 0단은 유계 양화만 쓴 논리식으로 정의되는 관계이고 이 항목의 0단은 재귀 관계 전체이다. 출처는 한 번에 양화사를 여러 개 붙이는 것을 허락하고(∃y⃗) 이 항목은 하나만 붙인다. 출처는 이 위계를 클리니(1943년)와 모스토프스키(1947년)가 시작했다고 적는다(3.6절 머리글). 예시 '모든 수에서 정의된다' 는 출처가 정의 뒤에 드는 예 TOT 와 같고, 예시 '정지 집합' 은 출처가 K 는 Σ⁰₁, 그 여집합은 Π⁰₁ 이라고 적는 것과 같다."
  - ref: coq-synthetic-computability
    loc: "theories/PostsTheorem/ArithmeticalHierarchySemantic.v:28–33, 644–664"
    checked: original
    note: "출처의 정의 isΣsem, isΠsem(28–33행)은 0단을 참거짓 값을 내는 함수 f 로 정한 관계로 두고, 한 단 올라갈 때마다 자리 하나를 '어떤 x' 나 '모든 x' 로 없앤다. 모든 자리 수 k 를 한꺼번에 정한다는 것까지 이 항목의 정의와 같은 꼴이다. 출처는 모든 함수를 계산 가능한 것으로 읽는 체계 안의 정의이고, 이 항목은 0단을 재귀 관계로 둔다. 출처는 새 인자를 맨 앞에 두고 이 항목은 맨 뒤에 둔다. 보조정리 negΣinΠsem(644–664행)이 이 항목의 (3)에 해당한다. 출처는 배중률을 쓰지 않는 체계여서 그 보조정리에 가정을 하나 더 두고, 이 사이트는 배중률을 쓰므로 가정 없이 진술한다."
  - ref: open-logic-project-text
    loc: "Totality is Undecidable, content/computability/computability-theory/total.tex:12–17, 54–58"
    checked: original
    note: "예시 '모든 수에서 정의된다' 의 집합은 출처의 Tot(모든 y 에서 φ_x(y) 가 정의되는 x 전체)이다. 출처는 Tot 이 계산 가능 열거 집합도 아니고 그 복잡도가 'further up on the “arithmetical hierarchy.”' 에 있다고만 적고 넘어간다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
수, $\vec{x}$와 $f(\vec{x}, y)$의 뜻은 [[primitive-recursive-function|원시 재귀 함수]]의 것이고, $W_k$(수의 길이 $k$인 기호열 전체의 집합)는 [[partial-functions-of-several-variables|여러 변수 부분함수의 합성과 원시 재귀]]의 것이며, $k$자리 관계와 $R(\vec{x})$는 [[primitive-recursive-relation|원시 재귀 관계]]의 것이다. 재귀 관계와 결정가능 집합은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 것이고, 멱집합 $\mathscr{P}$와 $(\mathbb{Z}_{\ge 0})^*$는 [[power-set]], [[string-of-symbols|기호열]]의 것이다. 아래에서 $k, n \ge 0$은 정수이다.

**자리 하나를 없애기.** $(k+1)$자리 관계 $R$에 대하여, $R(\vec{x}, y)$인 수 $y$가 있는 $\vec{x} \in W_k$ 전체의 $k$자리 관계를 $\exists y\, R(\vec{x}, y)$로 쓰고, 모든 수 $y$에서 $R(\vec{x}, y)$인 $\vec{x} \in W_k$ 전체의 $k$자리 관계를 $\forall y\, R(\vec{x}, y)$로 쓴다.

**산술 위계.** $k$자리 관계의 집합 $\Sigma^0_n(k)$와 $\Pi^0_n(k)$를 모든 $k$에 대해 한꺼번에, $n$에 대한 재귀로 정한다. $\Sigma^0_0(k)$와 $\Pi^0_0(k)$는 둘 다 $k$자리 재귀 관계 전체이고,
$$
\begin{aligned}
&\Sigma^0_{n+1}(k) \\
&\quad = \{\exists y\, R(\vec{x}, y) : R \in \Pi^0_n(k+1)\}, \\
&\Pi^0_{n+1}(k) \\
&\quad = \{\forall y\, R(\vec{x}, y) : R \in \Sigma^0_n(k+1)\}
\end{aligned}
$$
이다. 이런 집합이 모든 $n$과 $k$에 하나씩 정해진다는 것은 아래 (1)에서 보인다. $\Delta^0_n(k) = \Sigma^0_n(k) \cap \Pi^0_n(k)$로 둔다. $\Sigma^0_n(k)$, $\Pi^0_n(k)$, $\Delta^0_n(k)$의 원소를 차례로 $k$자리 **$\Sigma^0_n$-관계**, **$\Pi^0_n$-관계**, **$\Delta^0_n$-관계**라 하고, $n = 0, 1, 2, \dots$에 따른 이 분류를 **산술 위계**(arithmetical hierarchy)라 한다. 수의 집합 $A \subseteq \mathbb{Z}_{\ge 0}$는 $1$자리 관계 $\{\langle x \rangle : x \in A\}$가 $\Sigma^0_n$-관계, $\Pi^0_n$-관계, $\Delta^0_n$-관계일 때 차례로 **$\Sigma^0_n$-집합**, **$\Pi^0_n$-집합**, **$\Delta^0_n$-집합**이라 한다. 위 첨자 $0$은 이름의 일부이고 거듭제곱이 아니다.

다음이 성립한다.

1. (정해진다) 위의 두 조건을 만족하는 $\Sigma^0_n(k)$, $\Pi^0_n(k)$($n, k \ge 0$)가 정확히 한 벌 있다.
2. (낮은 단) $\Sigma^0_0(k) = \Pi^0_0(k) = \Delta^0_0(k)$는 $k$자리 재귀 관계 전체이고, $A \subseteq \mathbb{Z}_{\ge 0}$가 $\Sigma^0_0$-집합인 것은 정확히 결정가능 집합일 때이다. $P$가 $k$자리 관계라 하자.
   - (i) $P \in \Sigma^0_1(k)$인 것은 정확히 $(k+1)$자리 재귀 관계 $R$이 있어 $P$가 $\exists y\, R(\vec{x}, y)$일 때이고, $P \in \Pi^0_1(k)$인 것은 정확히 그런 $R$로 $P$가 $\forall y\, R(\vec{x}, y)$일 때이다.
   - (ii) $P \in \Sigma^0_2(k)$인 것은 정확히 $(k+2)$자리 재귀 관계 $R$이 있어, 모든 $\vec{x}$에서 $P(\vec{x})$인 것이 정확히 어떤 $y$가 있어 모든 $z$에서 $R(\vec{x}, y, z)$일 때인 것이다. $P \in \Pi^0_2(k)$인 것은 정확히 그런 $R$이 있어, 모든 $\vec{x}$에서 $P(\vec{x})$인 것이 정확히 모든 $y$마다 $R(\vec{x}, y, z)$인 $z$가 있을 때인 것이다.
3. (여집합) $R$이 $k$자리 관계일 때, $R \in \Sigma^0_n(k)$인 것은 정확히 $W_k - R \in \Pi^0_n(k)$일 때이고, $R \in \Pi^0_n(k)$인 것은 정확히 $W_k - R \in \Sigma^0_n(k)$일 때이다. 따라서 $R \in \Delta^0_n(k)$이면 $W_k - R \in \Delta^0_n(k)$이다. $A \subseteq \mathbb{Z}_{\ge 0}$와 $\mathbb{Z}_{\ge 0} - A$ 사이에서도 같다.
:::

:::english
Numbers are nonnegative integers, $W_k$ is the set of $k$-tuples of numbers, and a $k$-place relation is a subset of $W_k$. For a $(k+1)$-place relation $R$, write $\exists y\, R(\vec{x}, y)$ and $\forall y\, R(\vec{x}, y)$ for the $k$-place relations of those $\vec{x}$ for which some $y$, respectively every $y$, satisfies $R(\vec{x}, y)$.

**The arithmetical hierarchy.** Let $\Sigma^0_0(k) = \Pi^0_0(k)$ be the set of all $k$-place recursive relations. By recursion on $n$, for all $k$ at once, let $\Sigma^0_{n+1}(k)$ consist of the relations $\exists y\, R(\vec{x}, y)$ with $R \in \Pi^0_n(k+1)$, and let $\Pi^0_{n+1}(k)$ consist of the relations $\forall y\, R(\vec{x}, y)$ with $R \in \Sigma^0_n(k+1)$. Put $\Delta^0_n(k) = \Sigma^0_n(k) \cap \Pi^0_n(k)$. The members are called $k$-place $\Sigma^0_n$-, $\Pi^0_n$- and $\Delta^0_n$-relations. A set $A$ of numbers is a $\Sigma^0_n$-set (and so on) if $\{\langle x \rangle : x \in A\}$ is a $\Sigma^0_n$-relation.

1. These conditions determine exactly one family of sets $\Sigma^0_n(k)$, $\Pi^0_n(k)$.
2. (Low levels) At level $0$ all three classes are the recursive relations, and a set is $\Sigma^0_0$ iff it is decidable. A relation $P$ is $\Sigma^0_1$ iff it is $\exists y\, R(\vec{x}, y)$, and $\Pi^0_1$ iff it is $\forall y\, R(\vec{x}, y)$, for some recursive $R$. It is $\Sigma^0_2$ iff for some recursive $R$ we have $P(\vec{x})$ exactly when there is $y$ such that $R(\vec{x}, y, z)$ for all $z$; it is $\Pi^0_2$ iff for some recursive $R$ we have $P(\vec{x})$ exactly when for every $y$ there is $z$ with $R(\vec{x}, y, z)$.
3. (Complements) $R \in \Sigma^0_n(k)$ iff $W_k - R \in \Pi^0_n(k)$, and $R \in \Pi^0_n(k)$ iff $W_k - R \in \Sigma^0_n(k)$. Hence $\Delta^0_n(k)$ is closed under complements. The same holds for sets of numbers.
:::

## 직관

재귀 관계는 답을 늘 계산해 낼 수 있는 관계입니다. 여기에 "이런 $y$가 있는가"를 붙이면 $y$를 끝없이 찾아야 할 수 있어서, 답이 "있다"일 때만 언젠가 알게 됩니다. "모든 $y$에서 그런가"를 붙이면 거꾸로 답이 "아니다"일 때만 언젠가 알게 됩니다. 산술 위계는 관계를 말하는 데 이 두 물음을 몇 번 번갈아 붙이면 되는지로 관계를 나눕니다.

$\Sigma^0_n$은 "있다"로 시작하고, $\Pi^0_n$은 "모든"으로 시작합니다. 아래 첨자 $n$은 붙인 횟수입니다. 이를테면 "모든 $y$마다 $z$가 있어 $R(x, y, z)$이다"는 "모든"으로 시작해 두 번 붙였으므로 $\Pi^0_2$입니다. "있다"의 부정은 "모든 $y$에서 아니다"이므로, 여집합을 잡으면 $\Sigma$와 $\Pi$가 서로 바뀝니다((3)).

주의할 것이 하나 있습니다. 정의는 "이런 꼴로 **쓸 수 있다**"고 말할 뿐, 더 간단한 꼴로는 쓸 수 없다고 말하지 않습니다. 어떤 관계를 두 번 번갈아 붙여 적었다고 해서 그 관계가 재귀 관계가 아니라고 할 수는 없습니다.

## 성질의 증명

:::proof
**(1)** $k$자리 관계는 모두 $(\mathbb{Z}_{\ge 0})^*$의 부분집합이므로 $\mathscr{P}((\mathbb{Z}_{\ge 0})^*)$의 원소이다. $E$를 $\mathbb{Z}_{\ge 0}$에서 $\mathscr{P}(\mathscr{P}((\mathbb{Z}_{\ge 0})^*))$로의 함수 전체의 집합, $Y = E \times E$라 하자. $\rho \in E$를 $\rho(k)$가 $k$자리 재귀 관계 전체인 함수로 두고, $n \in \mathbb{Z}_{\ge 0}$과 $(\sigma, \pi) \in Y$에서 $G(n, (\sigma, \pi)) = (\sigma', \pi')$으로 정한다. 여기서 $\sigma'(k)$는 $\pi(k+1)$의 원소인 $(k+1)$자리 관계 $R$로 만든 $\exists y\, R(\vec{x}, y)$ 전체이고, $\pi'(k)$는 $\sigma(k+1)$의 원소인 $(k+1)$자리 관계 $R$로 만든 $\forall y\, R(\vec{x}, y)$ 전체이다. $\rho$, $\sigma'$, $\pi'$, $G$는 값을 정하는 조건으로 준 것이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수이다. [[primitive-recursive-function|원시 재귀 함수]]의 (2)($0$에서 시작하는 재귀)에 의해 $u(0) = (\rho, \rho)$, $u(n + 1) = G(n, u(n))$인 $u : \mathbb{Z}_{\ge 0} \to Y$가 정확히 하나 있다. $u(n) = (\sigma_n, \pi_n)$일 때 $\Sigma^0_n(k) = \sigma_n(k)$, $\Pi^0_n(k) = \pi_n(k)$로 둔다.

$n$에 대한 귀납으로 $\sigma_n(k)$와 $\pi_n(k)$의 원소는 모두 $k$자리 관계이다. 그래서 $G$의 정의에서 "$(k+1)$자리 관계 $R$로"라는 말은 $u$의 값에서는 아무것도 빼지 않고, $\Sigma^0_n(k)$, $\Pi^0_n(k)$는 정의의 두 조건을 만족한다. 두 조건을 만족하는 다른 한 벌이 있으면 그것도 함수 $\mathbb{Z}_{\ge 0} \to Y$를 주고 같은 재귀를 만족하므로 $u$와 같다.

**(2)** 앞 문장은 정의이고, 결정가능 집합에 관한 것은 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)이다. (i)은 $n = 0$에서의 정의이다. (ii)를 보자. $P \in \Sigma^0_2(k)$인 것은 정확히 $P$가 어떤 $S \in \Pi^0_1(k+1)$의 $\exists y\, S(\vec{x}, y)$일 때이고, $S \in \Pi^0_1(k+1)$인 것은 (i)에 의해 정확히 어떤 $(k+2)$자리 재귀 관계 $R$에 대해 $S(\vec{x}, y)$가 "모든 $z$에서 $R(\vec{x}, y, z)$"일 때이다. $\Pi^0_2$도 $\exists$와 $\forall$을 바꾸어 같다.

**(3)** $n$에 대한 귀납으로 다음을 모든 $k$에 대해 한꺼번에 보인다: $R \in \Sigma^0_n(k)$이면 $W_k - R \in \Pi^0_n(k)$이고, $R \in \Pi^0_n(k)$이면 $W_k - R \in \Sigma^0_n(k)$이다. $W_k - (W_k - R) = R$이므로 이것으로 (3)의 두 "정확히"가 모두 나온다.

$n = 0$이면 재귀 관계와 결정가능 집합의 (2)에 의해 재귀 관계의 여집합은 재귀 관계이다. $n$에서 성립한다고 하고 $R \in \Sigma^0_{n+1}(k)$라 하자. $S \in \Pi^0_n(k+1)$이 있어 $R$은 $\exists y\, S(\vec{x}, y)$이다. $\vec{x} \in W_k$가 $R$에 들지 않는 것은 정확히 $S(\vec{x}, y)$인 $y$가 없을 때, 곧 모든 $y$에서 $\langle \vec{x}, y \rangle \in W_{k+1} - S$일 때이다. 귀납 가정에 의해 $W_{k+1} - S \in \Sigma^0_n(k+1)$이므로 $W_k - R \in \Pi^0_{n+1}(k)$이다. $R \in \Pi^0_{n+1}(k)$이면 $S \in \Sigma^0_n(k+1)$로 $R$은 $\forall y\, S(\vec{x}, y)$이고, $\vec{x} \notin R$인 것은 정확히 $\langle \vec{x}, y \rangle \in W_{k+1} - S$인 $y$가 있을 때이다. 귀납 가정에 의해 $W_{k+1} - S \in \Pi^0_n(k+1)$이므로 $W_k - R \in \Sigma^0_{n+1}(k)$이다.

$R \in \Delta^0_n(k)$이면 $R$이 $\Sigma^0_n(k)$와 $\Pi^0_n(k)$에 다 들므로 $W_k - R$도 그 둘에 다 든다. 수의 집합 $A$에 대해서는 $\{\langle x \rangle : x \in \mathbb{Z}_{\ge 0} - A\} = W_1 - \{\langle x \rangle : x \in A\}$이므로 $k = 1$인 경우이다.
:::

## 예시와 반례

:::example[정지 집합]
[[halting-problem|정지 문제]]의 (1)에 의해 정지 집합은 $\mathrm{K} = \{e : \exists s\, \mathrm{T}_1(e, e, s)\}$입니다. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 원시 재귀 관계이고, 인자를 겹쳐 넣은 $\{\langle e, s \rangle : \mathrm{T}_1(e, e, s)\}$도 [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 원시 재귀 관계이므로 재귀 관계입니다. 그래서 (2)(i)에 의해 $\mathrm{K}$는 $\Sigma^0_1$-집합이고, (3)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 $\Pi^0_1$-집합입니다. 여집합을 직접 적으면 "모든 $s$에서 $\mathrm{T}_1(e, e, s)$가 아니다"입니다.
:::

:::example[모든 수에서 정의된다]
수 $e$가 정하는 $1$자리 부분함수 $\llbracket e \rrbracket_1$이 전역인 $e$ 전체의 집합은 $\Pi^0_2$-집합입니다. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (1)에 의해 $\llbracket e \rrbracket_1$이 $\langle x \rangle$에서 정의되는 것은 정확히 $\mathrm{T}_1(e, x, s)$인 $s$가 있을 때이므로, $\llbracket e \rrbracket_1$이 전역이라는 것은 "모든 $x$마다 $\mathrm{T}_1(e, x, s)$인 $s$가 있다"입니다. $\mathrm{T}_1$은 $3$자리 재귀 관계이므로 (2)(ii)의 꼴입니다.
:::

:::counterexample[번갈아 붙인 횟수가 말해 주지 않는 것]
$R(x, y, z)$를 "$x + y \le z + y$이거나 $z < x$"라 하면 $\exists y$, $\forall z$를 붙여 적은
$$
\begin{aligned}
&\{x : \text{어떤 } y \text{가 있어} \\
&\quad \text{모든 } z \text{에서 } R(x, y, z)\}
\end{aligned}
$$
는 $\Sigma^0_2$-집합입니다. 그런데 $x \le z$이면 앞의 조건이, $z < x$이면 뒤의 조건이 성립하므로 $R$은 늘 참이고, 이 집합은 $\mathbb{Z}_{\ge 0}$ 전체입니다. 전체 집합은 결정가능 집합이므로 $\Sigma^0_0$-집합이기도 합니다. $\Sigma^0_2$-집합이라는 것은 두 번 붙여 적을 수 있다는 뜻이지, 덜 붙여서는 적을 수 없다는 뜻이 아닙니다.
:::

## 확인 질문

:::check[$0$자리 관계는 산술 위계의 어디에 있는가?]
$W_0 = \{\varepsilon\}$이므로 $0$자리 관계는 $\emptyset$과 $W_0$ 둘뿐이고, 특성함수가 상수함수이므로 둘 다 재귀 관계입니다. 모든 $n$에서 $\Sigma^0_n(0)$과 $\Pi^0_n(0)$은 이 둘을 다 원소로 갖습니다. 이것은 모든 $k$에서 $\emptyset$과 $W_k$가 $\Sigma^0_n(k)$와 $\Pi^0_n(k)$에 든다는 것을 $n$에 대한 귀납으로 보이면 나옵니다. $R = \emptyset$이나 $R = W_{k+1}$로 두면 $\exists y\, R(\vec{x}, y)$와 $\forall y\, R(\vec{x}, y)$가 다시 $\emptyset$이나 $W_k$이기 때문입니다.
:::

:::check[$\Sigma^0_n(1)$을 정하는 데 왜 $1$자리 관계만으로는 모자란가?]
$\Sigma^0_{n+1}(1)$은 $\Pi^0_n(2)$의 관계에서 자리 하나를 없애 얻습니다. 그리고 $\Pi^0_n(2)$는 $\Sigma^0_{n-1}(3)$에서 얻습니다. 한 단 내려갈 때마다 자리가 하나 늘어나므로 모든 자리 수를 한꺼번에 정해야 합니다. (1)의 증명에서 재귀로 정하는 대상이 자리 수 $k$의 **함수**인 까닭이 이것입니다.
:::
