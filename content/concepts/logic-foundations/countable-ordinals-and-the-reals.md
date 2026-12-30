---
title: 가산 서수와 실수
title_en: "Countable Ordinals and the Reals"
aliases: [ℝ 에서 가산 서수 전체로의 전사, surjection from the reals onto the countable ordinals]
kind: theorem
field: logic-foundations
msc: ["03E10", "03E25"]
level: undergrad
proof: full
summary: "X × X 의 부분집합에 그것이 나타내는 정렬의 순서형을 짝지어 멱집합 𝒫(X × X) 에서 H(X) 로의 전사를 만들고, ℝ 에서 가산 서수 전체 H(ℕ) 으로의 전사를 얻는다. 이 전사가 오른쪽 역을 갖는 것이 앞부분의 단사의 족이 있는 것과 같다는 것과, ℝ 을 정렬할 수 있으면 H(ℕ) 의 크기가 ℝ 이하라는 것도 증명한다."
requires: [well-orders-on-subsets, hartogs-theorem, order-type-in-a-hartogs-set, comparing-cardinalities, equal-cardinality, power-set, section-of-a-surjection, regularity-of-the-next-cardinal, regular-and-singular-cardinals, well-ordered-set, partial-order, image-and-preimage, cantors-theorem, consequences-of-cantor-bernstein, reals-and-power-set-of-naturals, cantor-bernstein-examples, cardinality-of-products-and-function-sets, properties-of-cardinality-comparison]
sources:
  - ref: open-logic-project-text
    loc: "Hartogs' Lemma 의 증명, content/set-theory/choice/hartogs.tex:16–45"
    checked: original
    note: "출처는 A 의 부분집합 B 와 B 위의 정렬 R 의 쌍 전체의 집합 C 를 만들고, 치환 공리로 그 순서형 전체의 집합 α 를 얻는다. (1)의 함수는 쌍 (B, R) 에 순서형을 짝짓는 이 대응을 R 만의 함수로 적은 것이다."
  - ref: afp-cofinality-delta-system
    loc: "cf_csucc, Konig.thy:11–61"
    checked: original
    note: "출처는 선택 공리를 써서 다음 기수가 정칙임을 증명한다. (4)의 정칙성은 이 사이트의 앞 항목에서 ℝ 의 정렬을 가정해 얻은 것을 다시 적은 것이다."
  - ref: mathlib4-set-theory
    loc: "aleph_one_le_continuum, SetTheory/Cardinal/Continuum.lean:83"
    checked: original
    note: "ℵ₁ 이 연속체의 크기 이하라는 정리이다. 출처는 ℵ₀ 이 연속체보다 작다는 것에서 바로 얻는다. 여기서는 기수를 늘 비교할 수 있다고 하지 않으므로, 같은 부등식을 (3)과 (4)에서 단사의 족이나 ℝ 의 정렬을 가정하고 얻는다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$\mathcal{W}(X)$와 동치류 $[p]$는 [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 것이고, $H(X)$와 그 순서는 [[hartogs-theorem|하르톡스 정리]], $H(X)$의 최소 원소 $0$은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 것이다. 크기의 표기는 [[comparing-cardinalities|크기의 비교]]와 [[equal-cardinality|크기가 같다는 정의]], $\mathscr{P}(A)$는 [[power-set|멱집합]], 오른쪽 역은 [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]], 앞부분의 단사의 족은 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]], 정칙은 [[regular-and-singular-cardinals|정칙과 특이]], 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다. $X$를 집합이라 하자.

**관계의 순서형.** $R \subseteq X \times X$에 대하여 $S_R = \{x \in X : (x, x) \in R\}$로 쓰고, 함수 $\Phi_X : \mathscr{P}(X \times X) \to H(X)$를 다음과 같이 정한다. $(S_R, R) \in \mathcal{W}(X)$이면 $\Phi_X(R) = [(S_R, R)]$이고, 그렇지 않으면 $\Phi_X(R) = 0$이다. 다음이 성립한다.

1. (전사) $\Phi_X$는 전사이다. 따라서 $|H(X)| < |\mathscr{P}(\mathscr{P}(X \times X))|$이다.
2. (실수에서 가산 서수로) $\mathbb{R}$에서 $H(\mathbb{N})$으로의 전사가 있고, $|H(\mathbb{N})| < |\mathscr{P}(\mathbb{R})|$이다.
3. (오른쪽 역과 단사의 족) $\Phi_X$가 오른쪽 역을 갖는 것은 정확히 $H(X)$의 앞부분의 단사의 족이 있을 때이다. 그때 $|H(X)| \le |\mathscr{P}(X \times X)|$이다. 특히 $H(\mathbb{N})$의 앞부분의 단사의 족이 있으면 $|H(\mathbb{N})| \le |\mathbb{R}|$이다.
4. (실수의 정렬이 있으면) $\mathbb{R}$을 정렬할 수 있으면 $|H(\mathbb{N})| \le |\mathbb{R}|$이고, $H(\mathbb{N})$의 앞부분의 단사의 족이 있으며, $H(\mathbb{N})$은 정칙이다.

(1)–(3)에서는 $\mathbb{R}$이나 $X$를 정렬할 수 있다고 가정하지 않는다.
:::

:::english
$\mathcal{W}(X)$, the classes $[p]$, $H(X)$ with its order and its least element $0$, the notation for sizes, $\mathscr{P}(A)$, right inverses, families of injections of the initial parts, regularity and well-orderability are as in the earlier entries. Let $X$ be a set.

**The order type of a relation.** For $R \subseteq X \times X$ write $S_R = \{x \in X : (x, x) \in R\}$, and define a function $\Phi_X : \mathscr{P}(X \times X) \to H(X)$ as follows. If $(S_R, R) \in \mathcal{W}(X)$, then $\Phi_X(R) = [(S_R, R)]$; otherwise $\Phi_X(R) = 0$.

The following hold.

1. (Surjectivity) $\Phi_X$ is surjective. Hence $|H(X)| < |\mathscr{P}(\mathscr{P}(X \times X))|$.
2. (From the reals to the countable ordinals) There is a surjection from $\mathbb{R}$ to $H(\mathbb{N})$, and $|H(\mathbb{N})| < |\mathscr{P}(\mathbb{R})|$.
3. (Right inverses and families of injections) $\Phi_X$ has a right inverse if and only if $H(X)$ has a family of injections of its initial parts. In that case $|H(X)| \le |\mathscr{P}(X \times X)|$. In particular, if $H(\mathbb{N})$ has a family of injections of its initial parts, then $|H(\mathbb{N})| \le |\mathbb{R}|$.
4. (If the reals are well-orderable) If $\mathbb{R}$ is well-orderable, then $|H(\mathbb{N})| \le |\mathbb{R}|$, $H(\mathbb{N})$ has a family of injections of its initial parts, and $H(\mathbb{N})$ is regular.

In (1)–(3), neither $\mathbb{R}$ nor $X$ is assumed to be well-orderable.
:::

## 직관

자연수의 순서쌍을 모은 집합 $R$은 "누가 누구보다 앞선다"를 적은 표입니다. 표는 대부분 엉터리이지만, 어떤 표는 $\mathbb{N}$의 부분집합을 제대로 줄 세웁니다. 제대로 된 표에는 그 줄의 모양인 가산 서수를, 엉터리 표에는 $0$을 적어 주면 표 전체에서 가산 서수 전체로 가는 함수가 됩니다. 가산 서수는 모두 $\mathbb{N}$의 부분집합을 세운 줄의 모양이므로 빠지는 서수가 없습니다. 표 전체는 실수 전체와 크기가 같습니다. 그래서 실수가 가산 서수 전체를 덮습니다.

덮는다는 것과 실수 안에 가산 서수를 하나씩 심는다는 것은 다릅니다. 심으려면 서수마다 그 모양의 표를 하나씩 정해야 하는데, 같은 모양의 표는 많고 그중 하나를 가리키는 규칙이 눈에 띄지 않습니다. (3)은 이 "표를 하나씩 정하는 일"이 앞 단원의 단사의 족과 같은 일이라는 것을 말합니다. 실수에 정렬이 있으면 가장 앞에 있는 표를 고르면 됩니다.

## 증명

:::idea
정렬 순서는 반사적이므로 관계 $R$만 보고 그것이 줄 세운 집합 $S_R$을 되찾을 수 있습니다. 그래서 정렬의 쌍 $(S, R)$ 대신 $R$ 하나를 써도 됩니다. 전사가 있으면 역상을 잡는 함수가 멱집합 사이의 단사가 되므로 크기의 엄격한 부등식은 칸토어 정리에서 나옵니다.
:::

:::hint
$g : B \to A$가 전사이면 $A$의 부분집합 $S$에 역상 $g^{-1}(S)$를 대응시키는 함수가 단사인가요?
:::

:::hint
(3)에서 $R$의 순서형이 $\alpha$이면 $S_R$과 $H(X)_{\prec \alpha}$ 사이의 순서동형사상은 하나뿐입니다.
:::

:::proof
"순서형 (n)"은 [[order-type-in-a-hartogs-set|순서형과 서수]]의 번호이다.

**1의 증명.** $\alpha \in H(X)$라 하면 $\alpha = [(S, R)]$인 $(S, R) \in \mathcal{W}(X)$가 있다. $R \subseteq S \times S$이고 $R$은 $S$ 위의 [[partial-order|부분순서]]이므로 반사적이다. 따라서 $x \in X$에 대하여 $(x, x) \in R$인 것은 정확히 $x \in S$일 때이다. 곧 $S_R = S$이고 $\Phi_X(R) = \alpha$이다. 그러므로 $\Phi_X$는 전사이다.

$E \subseteq H(X)$에 [[image-and-preimage|역상]] $\Phi_X^{-1}(E)$를 대응시키는 함수 $\mathscr{P}(H(X)) \to \mathscr{P}(\mathscr{P}(X \times X))$를 생각하자. $\Phi_X$가 전사이므로 $\Phi_X\bigl(\Phi_X^{-1}(E)\bigr) = E$이고, 따라서 이 함수는 단사이다. [[cantors-theorem|칸토어 정리]]에 의해 $|H(X)| < |\mathscr{P}(H(X))|$이므로 [[consequences-of-cantor-bernstein|칸토어–베른슈타인 정리의 따름]]의 (4)의 (i)에 의해 $|H(X)| < |\mathscr{P}(\mathscr{P}(X \times X))|$이다.

**2의 증명.** [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이고, [[cantor-bernstein-examples|칸토어–베른슈타인 정리의 예]]의 (2)에 의해 $|\mathscr{P}(\mathbb{N})| = |\mathscr{P}(\mathbb{N} \times \mathbb{N})|$이다. 따라서 $\mathbb{R}$에서 $\mathscr{P}(\mathbb{N} \times \mathbb{N})$으로의 전단사가 있고, 이것과 $\Phi_{\mathbb{N}}$을 합성하면 $\mathbb{R}$에서 $H(\mathbb{N})$으로의 전사이다. 또 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (7)의 (iii)에 의해 $|\mathscr{P}(\mathbb{R})| = |\mathscr{P}(\mathscr{P}(\mathbb{N} \times \mathbb{N}))|$이므로, $X = \mathbb{N}$으로 둔 (1)과 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 (7)에 의해 $|H(\mathbb{N})| < |\mathscr{P}(\mathbb{R})|$이다.

**3의 증명.** $K = H(X)$로 쓴다.

$e : K \to \mathscr{P}(K \times X)$를 $K$의 앞부분의 단사의 족이라 하자. $a \in K$이면 $e(a)$는 정렬집합 $K_{\prec a}$에서 $X$로의 단사이므로, [[well-orders-on-subsets|부분집합 위의 정렬 전체]]의 (2)에 의해 상 $S_a = e(a)(K_{\prec a})$와
$$
\begin{aligned}
\psi(a) = \{&(e(a)(\beta), e(a)(\gamma)) : \\
&\beta, \gamma \in K_{\prec a},\ \beta \preceq \gamma\}
\end{aligned}
$$
에 대하여 $(S_a, \psi(a)) \in \mathcal{W}(X)$이고 이것은 $K_{\prec a}$와 순서동형이다. (1)의 증명의 첫 문단에 의해 $S_{\psi(a)} = S_a$이고, 순서형 (1)과 (3)에 의해
$$
\begin{aligned}
\Phi_X(\psi(a)) &= \operatorname{ot}_X(S_a, \psi(a)) \\
&= \operatorname{ot}_X(K_{\prec a}) = a
\end{aligned}
$$
이다. 따라서 함수 $\psi : K \to \mathscr{P}(X \times X)$는 $\Phi_X$의 오른쪽 역이다.

거꾸로 $\psi$를 $\Phi_X$의 오른쪽 역이라 하자. $e(0) = \emptyset$으로 둔다. $K_{\prec 0} = \emptyset$이므로 이것은 $K_{\prec 0}$에서 $X$로의 단사이다. $a \in K$이고 $a \ne 0$이라 하자. $R = \psi(a)$라 하면 $\Phi_X(R) = a \ne 0$이므로 $(S_R, R) \in \mathcal{W}(X)$이고 $\operatorname{ot}_X(S_R, R) = [(S_R, R)] = a$이다. 순서형 (4)에 의해 $(S_R, R)$에서 $K_{\prec a}$로의 순서동형사상이 정확히 하나 있다. 그 역함수를 $X$로의 함수로 본 것을 $e(a)$라 하면 $e(a)$는 $K_{\prec a}$에서 $X$로의 단사이다. $a$마다 $e(a)$가 하나로 정해지므로 $e$는 $K$의 앞부분의 단사의 족이다.

오른쪽 역은 단사이므로 그때 $|H(X)| \le |\mathscr{P}(X \times X)|$이다. $X = \mathbb{N}$이면 (2)의 증명에서 본 $|\mathscr{P}(\mathbb{N} \times \mathbb{N})| = |\mathbb{R}|$에 의해 $|H(\mathbb{N})| \le |\mathbb{R}|$이다.

**4의 증명.** $\mathbb{R}$을 정렬할 수 있으면 [[regularity-of-the-next-cardinal|다음 기수의 정칙성]]의 (3)의 (ii)에 의해 $H(\mathbb{N})$의 앞부분의 단사의 족이 있고 $H(\mathbb{N})$은 정칙이다. (3)에 의해 $|H(\mathbb{N})| \le |\mathbb{R}|$이다.
:::

## 예시와 반례

:::example[관계 세 개의 값]
$X = \mathbb{N}$이라 합시다. $R = \{(1, 1), (1, 2), (2, 2)\}$이면 $S_R = \{1, 2\}$이고 $R$은 $1$을 $2$ 앞에 세운 정렬이므로 $\Phi_{\mathbb{N}}(R)$은 유한 서수 $2$입니다. $R = \{(1, 2)\}$이면 $S_R = \emptyset$이고 $R \subseteq \emptyset \times \emptyset$이 아니므로 값은 $0$입니다. $R = \{(m, n) \in \mathbb{N} \times \mathbb{N} : m \le n\}$이면 값은 $\mathbb{N}$의 보통 순서의 순서형 $\omega$입니다.
:::

:::example[$X$가 작을 때의 (1)]
$X = \emptyset$이면 $H(X) = \{0\}$이고 $\mathscr{P}(\mathscr{P}(X \times X))$의 원소는 둘입니다. $X = \{1\}$이면 $H(X)$의 원소는 둘이고 $\mathscr{P}(X \times X)$의 원소도 둘이며 $\mathscr{P}(\mathscr{P}(X \times X))$의 원소는 넷입니다. 둘째 경우에 $\Phi_X$는 $\emptyset$을 $0$으로, $\{(1, 1)\}$을 $1$로 보내는 전단사입니다.
:::

:::counterexample[전사에서 곧바로 단사를 얻으려 하면]
(2)의 전사 $\mathbb{R} \to H(\mathbb{N})$이 있다는 것에서 $|H(\mathbb{N})| \le |\mathbb{R}|$이라고 적으면 증명에 빈틈이 생깁니다. [[section-of-a-surjection|전사의 오른쪽 역과 선택함수]]의 (1)은 전사가 나가는 쪽의 집합, 여기서는 $\mathbb{R}$에 선택함수(공집합이 아닌 부분집합마다 그 원소 하나를 주는 함수)가 있다고 가정합니다. 그래서 (3)과 (4)는 단사의 족이나 $\mathbb{R}$의 정렬을 가정으로 둡니다.
:::

## 확인 질문

:::check[(1)의 증명에서 정렬 순서가 반사적이라는 것은 어디에 쓰이는가?]
$R$에서 $S$를 되찾는 데 쓰입니다. $S$의 원소 $x$마다 $(x, x) \in R$이므로 $S_R = S$입니다. 엄격한 부분 $\prec$를 썼다면 원소가 하나인 집합의 정렬과 공집합의 정렬이 둘 다 $\emptyset$이 되어 구별되지 않습니다.
:::

:::check[$|H(\mathbb{N})| < |\mathscr{P}(\mathbb{R})|$은 $\mathbb{R}$의 정렬 없이 어떻게 나왔는가?]
전사 $\mathbb{R} \to H(\mathbb{N})$의 역상을 잡으면 $\mathscr{P}(H(\mathbb{N}))$에서 $\mathscr{P}(\mathbb{R})$로의 단사가 됩니다. 역상을 잡는 데는 고르는 일이 없습니다. 여기에 칸토어 정리의 $|H(\mathbb{N})| < |\mathscr{P}(H(\mathbb{N}))|$을 이으면 됩니다.
:::
