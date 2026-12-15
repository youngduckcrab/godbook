---
title: 전사의 오른쪽 역과 선택함수
title_en: Right Inverses of Surjections and Choice Functions
aliases: [전사의 오른쪽 역, 오른쪽 역, 전사의 단면, right inverse of a surjection, section of a surjection]
kind: theorem
field: logic-foundations
msc: ["03E25"]
level: undergrad
summary: 집합 B 에 선택함수가 있으면 B 에서 A 로의 전사마다 각 원소의 역상에서 원소 하나를 골라 오른쪽 역을 만들 수 있고, 그래서 A 에서 B 로의 단사가 생긴다. 전사가 오른쪽 역을 갖는 것은 정확히 역상들로 된 집합족이 선택함수를 가질 때이며, 이것으로 선택 공리가 모든 전사가 오른쪽 역을 갖는다는 명제와 같다는 것을 증명한다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, function-composition, inverse-function, image-and-preimage, recursion-theorem, family-of-sets, comparing-cardinalities, equal-cardinality, properties-of-cardinality-comparison, injections-and-surjections-compared, cantor-bernstein-theorem, choice-function]
proof: full
sources:
  - ref: sep-axiom-of-choice
    loc: "1. Origins and Chronology of the Axiom of Choice, sep-ac.txt:71–78, AC4, sep-ac.txt:142–146; 5. The Axiom of Choice and Logic, sep-ac.txt:835–868"
    checked: original
    note: "출처는 'AC4: Any surjective function has a right inverse.' 를 적고, 이것이 관계의 꼴인 AC3 과 보통의 집합론에서 동치라고 적는다(142–146). (6)이 AC4 와 선택 공리의 동치를 이 사이트의 꼴(모든 집합에 선택함수가 있다)로 진술한 것이다. 출처는 5절에서 디아코네스쿠의 논증을 적을 때 동치류로 보내는 사상에 AC4 를 써서 각 동치류에 그 원소를 대응시키는 사상을 얻는다(838–868). (4)가 말하는 대로 전사의 오른쪽 역이 역상들의 선택함수를 주는 한 경우이다. 예 '역상의 크기를 곱한 오른쪽 역의 개수'에서 개수를 역상의 크기의 곱으로 세는 것은 출처가 인용하는 체르멜로의 'covering 의 개수는 부분집합 M′ 들의 크기의 곱과 같다'(71–78)와 같은 발상이다."
  - ref: open-logic-project-text
    loc: "Inverses of Functions, content/sets-functions-relations/functions/inverses.tex:54–59, 91–119"
    checked: original
    note: "출처는 f : A → B 에 대하여 모든 y ∈ B 에서 f(h(y)) = y 인 h : B → A 를 f 의 'right inverse' 라 정의하고(54–59), 전사는 오른쪽 역을 갖는다는 명제(91–95)를 y 마다 f(x_y) = y 인 x_y 를 골라 증명한다(97–113). 그 각주(102–111)는 이 증명이 선택 공리를 가정한다고 적고, A = ℕ 이거나 A 가 유한이거나 f 가 전단사이면 선택 공리가 필요 없다고 적는다. 이 항목의 (1)은 그 증명의 '고르기'를 정의역의 선택함수 하나로 바꾼 것이다. 출처가 말한 경우 가운데 정의역이 ℕ 이거나 유한인 경우에는 정의역에 선택함수가 있고(choice-function 의 (4)), 함수가 전단사인 경우에는 역상들의 집합족의 선택함수가 하나뿐이어서 (4)가 오른쪽 역을 준다. 출처는 오른쪽 역을 갖는 함수가 전사라는 것을 연습문제로 둔다(116–119). 이것은 injections-and-surjections-compared 의 (3)이다. 확인 질문 '$g$가 전단사이면 오른쪽 역은 무엇인가?'는 각주의 전단사인 경우(110–111)와 같은 관찰이고, 확인 질문 '(1)에서 $B \\subseteq \\mathbb{N}$이고 $c$가 $c_{\\mathbb{N}}$을 제한한 것이면 $s$는 무엇인가?'는 각주가 선택 공리가 필요 없다고 하는 정의역이 ℕ 인 경우(109)와 같은 경우이다."
  - ref: hammack-book-of-proof
    loc: "14.3절 Exercises 1, p.283; 14.4절 Exercises 7, p.290; Solutions for Chapter 14, 14.3절 1, p.363, 14.4절 7, p.364"
    checked: original
    note: "14.3절 연습문제 1 은 B 가 비가산이고 A 에서 B 로의 전사 f 가 있을 때 A 의 크기에 대해 무엇을 말할 수 있는지 묻는다. 책 끝의 풀이(p.363)는 b ∈ B 마다 f(a_b) = b 인 a_b 를 잡아 U = {a_b : b ∈ B} 를 만든다. 14.4절 연습문제 7 은 A 에서 B 로의 단사와 A 에서 B 로의 전사가 있으면 A 에서 B 로의 전단사가 있는지 묻고, 풀이(p.364)는 b ∈ B 마다 g(x_b) = b 인 x_b 를 'choose' 해 g′(b) = x_b 로 B 에서 A 로의 단사를 만든 뒤 칸토어–베른슈타인 정리를 쓰라고 한다(풀이는 g⁻¹({b}) 를 g⁻¹({x}) 로 적는다). (3)은 이 풀이의 고르기를 A 의 선택함수로 바꾼 것이다. 이 책에는 'axiom of choice' 와 'choice function' 이 나오지 않는다(검색어 'axiom of choice', 'choice function', 'right inverse' — 0건)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값, 출처 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
아래에서 $A$, $B$, $X$는 [[set|집합]]이다. 함수, 단사·전사·전단사, 합성, 항등함수 $i_A$, 역상 $g^{-1}(\{a\})$는 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[function-composition|합성]], [[inverse-function|역관계와 역함수]], [[image-and-preimage|상과 역상]]의 것이고, 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]]의 것이다. $X$의 선택함수, 집합족의 선택함수, 선택 공리는 [[choice-function|선택함수]]의 것이다.

함수 $g : B \to A$에 대하여, 함수 $s : A \to B$로서 $g \circ s = i_A$인 것을 $g$의 **오른쪽 역**(right inverse)이라 한다. 이때 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (3)에 의해 $g$는 전사이고 $s$는 단사이며 $|A| \le |B|$이다.

다음이 성립한다.

1. (선택함수가 주는 오른쪽 역) $g : B \to A$가 전사이고 $c$가 $B$의 선택함수라 하자. $a \in A$마다 $g^{-1}(\{a\})$는 $B$의 공집합이 아닌 부분집합이고, $s(a) = c\bigl(g^{-1}(\{a\})\bigr)$로 정한 함수 $s : A \to B$는 $g$의 오른쪽 역이다. 따라서 $s$는 단사이고 $|A| \le |B|$이다.
2. (크기 비교와 전사) $B$에 선택함수가 있으면, $|A| \le |B|$인 것은 정확히 $A = \emptyset$이거나 $B$에서 $A$로의 전사가 있을 때이다.
3. (단사와 전사가 함께 있을 때) $A$에 선택함수가 있고 $A$에서 $B$로의 단사와 $A$에서 $B$로의 전사가 모두 있으면 $|A| = |B|$이다.
4. (오른쪽 역과 역상들의 선택함수) $g : B \to A$가 전사라 하고
   $$
   \begin{aligned}
   \mathcal{R}_g = \{&F \in \mathscr{P}(B) : {} \\
   &\text{어떤 } a \in A \text{에 대하여} \\
   &F = g^{-1}(\{a\})\}
   \end{aligned}
   $$
   라 하자. $\mathcal{R}_g$는 $\emptyset$을 원소로 갖지 않는 $B$의 집합족이고, $F \in \mathcal{R}_g$마다 $F = g^{-1}(\{a\})$인 $a \in A$는 하나뿐이다. 그리고 $g$가 오른쪽 역을 갖는 것은 정확히 $\mathcal{R}_g$가 선택함수를 가질 때이다.
5. (사영의 오른쪽 역) $\mathcal{A}$가 $\emptyset$을 원소로 갖지 않는 $X$의 집합족이라 하고
   $$E = \{(A, x) \in \mathcal{A} \times X : x \in A\}$$
   라 하자. $(A, x) \in E$에 $A$를 대응시키는 함수 $p : E \to \mathcal{A}$는 전사이고, $p$가 오른쪽 역을 갖는 것은 정확히 $\mathcal{A}$가 선택함수를 가질 때이다.
6. (선택 공리의 다른 꼴) 선택 공리가 성립하는 것은 정확히 "모든 집합 $A$, $B$와 모든 전사 $g : B \to A$에 대하여 $g$가 오른쪽 역을 갖는다"가 성립할 때이다.
:::

:::english
For a function $g : B \to A$, a function $s : A \to B$ with $g \circ s = i_A$ is called a **right inverse** of $g$; then $g$ is surjective and $s$ is injective.

1. If $g : B \to A$ is surjective and $c$ is a choice function of $B$, then $s(a) = c(g^{-1}(\{a\}))$ defines a right inverse of $g$; hence $|A| \le |B|$.
2. If $B$ has a choice function, then $|A| \le |B|$ if and only if $A = \emptyset$ or there is a surjection $B \to A$.
3. If $A$ has a choice function and there are both an injection and a surjection from $A$ to $B$, then $|A| = |B|$.
4. For a surjection $g : B \to A$, the fibres $g^{-1}(\{a\})$ form a family $\mathcal{R}_g$ of nonempty subsets of $B$, each fibre determines its $a$, and $g$ has a right inverse if and only if $\mathcal{R}_g$ has a choice function.
5. If $\mathcal{A}$ is a family of nonempty subsets of $X$ and $E = \{(A, x) \in \mathcal{A} \times X : x \in A\}$, the projection $p : E \to \mathcal{A}$ is surjective, and it has a right inverse if and only if $\mathcal{A}$ has a choice function.
6. The axiom of choice holds if and only if every surjection has a right inverse.
:::

## 직관

전사 $g : B \to A$를 거꾸로 따라가면 $A$의 원소 $a$마다 $g(b) = a$인 $b$들의 집합, 곧 역상 $g^{-1}(\{a\})$가 나옵니다. 전사이므로 이 집합은 비어 있지 않고, 서로 다른 $a$의 역상은 겹치지 않습니다. 오른쪽 역 $s$는 각 역상에서 원소 하나씩을 골라 $s(a)$로 삼은 것입니다. 그래서 오른쪽 역을 만드는 일은 역상들로 된 집합족의 선택함수를 만드는 일과 같고, 이것이 (4)입니다.

$B$ 전체에 선택함수가 있으면 그것을 역상들에 쓰면 되므로 (1)이 됩니다. [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (4)는 $B$가 자연수의 부분집합일 때 "가장 작은 원소"로 이 일을 했고, (1)은 그 "가장 작은 원소"를 $B$의 선택함수로 바꾼 것입니다.

(5)는 반대 방향을 보여 줍니다. 공집합이 아닌 집합들로 된 집합족 $\mathcal{A}$가 있으면, "집합 $A$와 그 원소 $x$의 짝" 전체 $E$에서 $\mathcal{A}$로 가는 사영 $p$는 전사이고, $p$의 오른쪽 역은 $A$마다 짝 $(A, x)$ 하나, 곧 $A$의 원소 $x$ 하나를 정합니다. 그래서 모든 전사가 오른쪽 역을 가지면 모든 집합족이 선택함수를 갖고, (6)이 나옵니다.

## 증명

:::idea
(1)은 $s(a)$가 역상 $g^{-1}(\{a\})$에 있으므로 $g(s(a)) = a$라는 것을 읽습니다. (2)는 한쪽은 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (1), 다른 쪽은 (1)입니다. (3)은 전사에서 (1)로 반대 방향의 단사를 얻고 칸토어–베른슈타인 정리를 씁니다. (4)와 (5)는 오른쪽 역과 선택함수를 서로 식으로 바꿉니다.
:::

:::hint
(4)에서 $F \in \mathcal{R}_g$에 대응하는 $a$는 $F$의 아무 원소의 $g$의 값이고, 그것이 하나로 정해진다는 것이 선택함수 $e(F) = s(a)$를 함수로 만듭니다. (6)의 한 방향은 (5)를 $\mathcal{A} = \mathscr{P}(X) - \{\emptyset\}$으로 씁니다.
:::

:::proof
**(1)** $a \in A$이면 $g$가 전사이므로 $g(b) = a$인 $b \in B$가 있고, 그 $b$는 $g^{-1}(\{a\}) = \{b \in B : g(b) = a\}$의 원소이다. 곧 $g^{-1}(\{a\})$는 $B$의 공집합이 아닌 부분집합이고 $c\bigl(g^{-1}(\{a\})\bigr)$는 $B$의 원소로 정해져 있다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $s = \{(a, c(g^{-1}(\{a\}))) : a \in A\}$는 $A$에서 $B$로의 함수이다. $s(a) \in g^{-1}(\{a\})$이므로 $g(s(a)) = a$, 곧 $g \circ s = i_A$이다. [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (3)에 의해 $s$는 단사이고 $|A| \le |B|$이다.

**(2)** $|A| \le |B|$이고 $A \ne \emptyset$이면 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (1)에 의해 $B$에서 $A$로의 전사가 있다(이 방향은 선택함수를 쓰지 않는다). 거꾸로 $A = \emptyset$이면 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (4)에 의해 $|A| \le |B|$이고, $B$에서 $A$로의 전사가 있으면 $B$의 선택함수와 (1)에 의해 $|A| \le |B|$이다.

**(3)** $A$에서 $B$로의 전사가 있고 $A$에 선택함수가 있으므로, (1)을 $A$와 $B$의 자리를 바꿔 쓰면 $|B| \le |A|$이다. $A$에서 $B$로의 단사가 있으므로 $|A| \le |B|$이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|A| = |B|$이다.

**(4)** $\mathcal{R}_g$는 $\mathscr{P}(B)$의 부분집합이므로 $B$의 집합족이다. $F \in \mathcal{R}_g$이면 $F = g^{-1}(\{a\})$인 $a \in A$가 있고, (1)의 첫 문장에서처럼 $F \ne \emptyset$이다. 곧 $\emptyset \notin \mathcal{R}_g$이다. $F = g^{-1}(\{a\}) = g^{-1}(\{a'\})$이면 $F$의 원소 $b$에서 $a = g(b) = a'$이므로 그런 $a$는 하나뿐이다. 이 $a$를 $\alpha(F)$로 쓰면 재귀 정리의 (1)에 의해 $\alpha : \mathcal{R}_g \to A$는 함수이고 $F = g^{-1}(\{\alpha(F)\})$이다.

$\mathcal{R}_g$의 선택함수 $e$가 있다고 하자. $a \in A$마다 $g^{-1}(\{a\}) \in \mathcal{R}_g$이므로 $s(a) = e(g^{-1}(\{a\}))$로 $s : A \to B$가 정해지고(재귀 정리의 (1)), $s(a) \in g^{-1}(\{a\})$이므로 $g(s(a)) = a$이다. 곧 $s$는 $g$의 오른쪽 역이다.

거꾸로 $g$의 오른쪽 역 $s$가 있다고 하자. $F \in \mathcal{R}_g$에서 $e(F) = s(\alpha(F))$로 정하면 $e : \mathcal{R}_g \to B$는 함수이고(재귀 정리의 (1)), $g(e(F)) = g(s(\alpha(F))) = \alpha(F)$이므로 $e(F) \in g^{-1}(\{\alpha(F)\}) = F$이다. 곧 $e$는 $\mathcal{R}_g$의 선택함수이다.

**(5)** $E$는 $\mathcal{A} \times X$의 부분집합이고, $p = \{((A, x), A) : (A, x) \in E\}$는 $E$에서 $\mathcal{A}$로의 함수이다. $A \in \mathcal{A}$이면 $A \ne \emptyset$이므로 $A$의 원소 $x$가 있고, $(A, x) \in E$, $p(A, x) = A$이다. 곧 $p$는 전사이다.

$\mathcal{A}$의 선택함수 $c$가 있으면 $A \in \mathcal{A}$에서 $c(A) \in A$이므로 $(A, c(A)) \in E$이고, $s(A) = (A, c(A))$로 정한 $s : \mathcal{A} \to E$는 함수이며(재귀 정리의 (1)) $p(s(A)) = A$이다. 곧 $s$는 $p$의 오른쪽 역이다.

거꾸로 $p$의 오른쪽 역 $s$가 있으면, $A \in \mathcal{A}$에서 $s(A) \in E$이므로 $s(A) = (A', x)$이고 $x \in A'$인 $A' \in \mathcal{A}$와 $x \in X$가 있으며, $A' = p(s(A)) = A$이다. 곧 $s(A)$는 $(A, x)$ 꼴이고 둘째 성분 $x$는 순서쌍 $s(A)$에서 하나로 정해지며 $x \in A$이다. 이 둘째 성분을 $c(A)$로 하면 $c : \mathcal{A} \to X$는 함수이고(재귀 정리의 (1)) $c(A) \in A$이다. 곧 $c$는 $\mathcal{A}$의 선택함수이다.

**(6)** 선택 공리가 성립한다고 하자. $g : B \to A$가 전사이면 $B$에 선택함수가 있으므로 (1)에 의해 $g$는 오른쪽 역을 갖는다.

거꾸로 모든 전사가 오른쪽 역을 갖는다고 하고 $X$를 집합이라 하자. $\mathcal{A} = \mathscr{P}(X) - \{\emptyset\}$은 $\emptyset$을 원소로 갖지 않는 $X$의 집합족이므로 (5)의 전사 $p : E \to \mathcal{A}$가 있고, 가정에 의해 $p$는 오른쪽 역을 갖는다. (5)에 의해 $\mathcal{A}$의 선택함수가 있고, 이것이 $X$의 선택함수이다([[choice-function|선택함수]]의 정의 뒤 문장). $X$는 아무 집합이었으므로 선택 공리가 성립한다.
:::

## 예시와 반례

:::example[절댓값 함수의 오른쪽 역]
$Z_0 = \{n \in \mathbb{Z} : 0 \le n\}$이고 $g : \mathbb{Z} \to Z_0$을 $g(n) = |n|$이라 하면 $g$는 전사이고 $g^{-1}(\{k\}) = \{k, -k\}$입니다. [[choice-function|선택함수]]의 예 '정수의 선택함수'의 $c$는 절댓값이 가장 작은 원소를 주되 둘이면 양수 쪽을 주므로, (1)의 $s$는 $s(k) = c(\{k, -k\}) = k$입니다. 음수 쪽을 주는 선택함수를 쓰면 $s(k) = -k$인 다른 오른쪽 역이 나옵니다. 오른쪽 역은 하나로 정해지지 않습니다.
:::

:::counterexample[절댓값 함수의 오른쪽 역 $s$에서 $s \circ g$는 항등함수가 아니다]
위의 $g(n) = |n|$과 $s(k) = k$에서 $g \circ s = i_{Z_0}$이지만 $s(g(-1)) = s(1) = 1 \ne -1$이므로 $s \circ g \ne i_{\mathbb{Z}}$입니다. 또 $s$의 값은 $0$ 이상이므로 $s$는 전사가 아닙니다. 오른쪽 역은 $g$를 한쪽에서만 되돌립니다.
:::

:::example[역상의 크기를 곱한 오른쪽 역의 개수]
$B = \{1, 2, 3, 4, 5\}$, $A = \{1, 2\}$이고 $g(n)$이 $n$이 홀수이면 $1$, 짝수이면 $2$라 합시다. 역상은 $g^{-1}(\{1\}) = \{1, 3, 5\}$, $g^{-1}(\{2\}) = \{2, 4\}$입니다. (4)에 의해 오른쪽 역은 이 두 집합에서 원소를 하나씩 정하는 것과 같으므로 $3 \cdot 2 = 6$개이고, 그 가운데 $B \subseteq \mathbb{N}$의 가장 작은 원소를 쓰는 것은 $s(1) = 1$, $s(2) = 2$입니다.
:::

:::example[작은 집합족의 사영]
$X = \{1, 2\}$, $\mathcal{A} = \{\{1\}, \{1, 2\}\}$라 하면 (5)의 $E$는 $\{(\{1\}, 1), (\{1, 2\}, 1), (\{1, 2\}, 2)\}$입니다. $p$의 오른쪽 역은 $\{1\}$을 $(\{1\}, 1)$로 보내고 $\{1, 2\}$를 $(\{1, 2\}, 1)$이나 $(\{1, 2\}, 2)$로 보내는 두 개이고, 각각 $\mathcal{A}$의 선택함수 두 개에 대응합니다.
:::

## 확인 질문

:::check[$g$가 전단사이면 오른쪽 역은 무엇인가?]
역상 $g^{-1}(\{a\})$는 원소가 하나뿐이므로 어느 선택함수를 써도 $s(a)$는 그 원소, 곧 $g(b) = a$인 하나뿐인 $b$입니다. 오른쪽 역은 하나뿐이고 $g$의 역함수 $g^{-1}$입니다. (4)로 보면 $\mathcal{R}_g$의 원소가 모두 원소 하나인 집합이어서 선택함수가 하나뿐입니다.
:::

:::check[(1)에서 $B \subseteq \mathbb{N}$이고 $c$가 $c_{\mathbb{N}}$을 제한한 것이면 $s$는 무엇인가?]
$s(a)$는 $g^{-1}(\{a\})$의 가장 작은 원소입니다. 이것은 [[injections-and-surjections-compared|단사와 전사로 크기 비교하기]]의 (4)의 $s$와 같은 함수입니다.
:::

:::check[(3)에서 $A$의 선택함수는 어디에 쓰이는가?]
$A$에서 $B$로의 전사에서 $B$에서 $A$로의 단사를 얻는 곳에만 쓰입니다. (1)을 $A$와 $B$의 자리를 바꿔 쓰므로 역상들은 $A$의 부분집합이고, 그래서 $B$가 아니라 $A$의 선택함수가 필요합니다. 단사에서 $|A| \le |B|$를 읽는 것과 칸토어–베른슈타인 정리는 선택함수를 쓰지 않습니다.
:::

:::check[(5)에서 $\mathcal{A} = \emptyset$이면 어떻게 되는가?]
$E = \emptyset$이고 $p$는 정의역이 공집합인 함수입니다. 정의역이 공집합인 함수 $\emptyset$이 $p$의 오른쪽 역이자 $\mathcal{A}$의 선택함수이므로 두 조건이 모두 성립합니다.
:::
