---
title: 번사이드 보조정리
title_en: Burnside's Lemma on Counting Orbits
aliases: [번사이드의 궤도 세기 정리, 코시–프로베니우스 보조정리, 궤도의 개수와 고정점의 평균, 교환하는 쌍의 개수, Burnside's lemma, Burnside's counting theorem, Cauchy–Frobenius lemma, orbit-counting theorem]
kind: theorem
field: group-theory
msc: ["20B05", "05E18"]
level: undergrad
summary: 유한군이 유한집합에 작용할 때 궤도의 개수는 군의 원소마다 센 고정점의 개수의 평균이라는 것을, 원소와 그것이 고정하는 점의 쌍을 두 가지로 세어 증명한다. 그 결과로 원소가 둘 이상인 집합에 추이적으로 작용하는 유한군에는 고정점이 없는 원소가 있고, 유한군은 진부분군의 켤레들로 덮이지 않는다.
requires: [group, subgroup, group-action, group-action-examples, orbit-of-an-action, stabilizer-and-fixed-points, orbit-stabilizer-theorem, orbit-counting-by-characters, conjugacy-class, class-equation, number-of-elements-is-unique, image-of-finite-set, double-counting, sum-over-a-finite-set, burnside-paqb-theorem, invertible-matrix-over-a-domain, complex-schur-triangularization, symmetric-group, alternating-group, dihedral-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "14장 Group Actions, 14.2 The Class Equation, Example 14.13 (p.171); 14.3 Burnside’s Counting Theorem, Lemma 14.18 과 Theorem 14.19 (p.173), Example 14.20 (p.173–174)"
    checked: original
    note: "(1)이 출처 Theorem 14.19 이다. 출처의 증명도 고정되는 쌍을 두 가지로 세고 궤도마다 안정자의 크기를 더한다. 출처는 X 가 유한집합이라는 가정을 적지 않고 셈에서 쓴다. Example 14.20 은 원소가 다섯인 집합 위의 원소가 넷인 군으로 궤도 셋을 센다. Example 14.13 은 D₄ 의 중심과 켤레류를 적으며, 확인 질문 '$D_4$에서 서로 교환되는 순서쌍은 몇 개인가?'가 쓰는 켤레류 다섯 개가 그것이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Burnside's Lemma 절, source/s_polya_burnside.ptx:3–57"
    checked: original
    note: "출처의 증명(48–57줄)도 군의 원소와 그것이 고정하는 대상의 쌍 전체를 두 번 센다. 이름에 관한 각주(3줄)는 \"not originally proved by Burnside. It was known to Frobenius and for the most part by Cauchy.\" 라고 적는다. '역사와 맥락' 의 근거이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "6장 Pólya–Redfield Counting, 6.2 Burnside’s Theorem, Theorem 6.2.5 (p.142)"
    checked: original
    note: "출처 Theorem 6.2.5 는 색칠 위의 작용에서 같은 등식을 진술하고, 궤도의 크기가 군의 크기를 안정자의 크기로 나눈 것이라는 사실로 증명한다."
  - ref: chen-napkin
    loc: "Group actions overkill AIME problems 장, Burnside's lemma 절, Theorem [Burnside's lemma], tex/H113/action.tex:143–158; 장 끝의 문제, tex/H113/action.tex:306–312"
    checked: original
    note: "출처는 (1)을 진술하고 증명을 문제로 남기며, 힌트는 g·x = x 인 쌍 (g, x) 를 두 가지로 세라는 것이다. 이름에 대해서는 번사이드가 증명한 것이 아니며 'Cauchy got there first' 라고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한군이고 $e$가 그 항등원이며, $X$가 유한집합이고 $G$가 $X$에 작용한다고 하자. 작용은 [[group-action|군의 작용]], 궤도와 추이적 작용은 [[orbit-of-an-action|궤도]], 안정자 $G_x$와 $g$의 고정점 전체 $X^g = \{x \in X : g \cdot x = x\}$는 [[stabilizer-and-fixed-points|안정자와 고정점]], 켤레류는 [[conjugacy-class|켤레류]]의 것이다. 유한집합 위의 합 $\sum_{g \in G}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이다. [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]에서처럼 궤도 전체의 집합 $\{G \cdot x : x \in X\}$의 원소의 개수를 이 작용의 궤도의 개수라 하고 $r$로 쓴다.

다음이 성립한다.

1. (번사이드 보조정리)
   $$
   \sum_{g \in G} |X^g| = |G| \cdot r
   $$
   이다. 곧 궤도의 개수는 $G$의 원소의 고정점의 개수의 평균이다.
2. (고정점이 없는 원소) 작용이 추이적이고 $X$에 서로 다른 두 원소가 있으면 $X^g = \emptyset$인 $g \in G$가 있다.
3. (진부분군의 켤레) $H$가 $G$의 부분군이고 $H \ne G$이면, 모든 $a \in G$에서 $g \notin aHa^{-1}$인 $g \in G$가 있다. 곧 $H$의 켤레들의 합집합은 $G$가 아니다.
4. (교환하는 쌍) $G$의 켤레류의 개수를 $s$라 하면
   $$
   \begin{aligned}
   &|\{(g, h) \in G \times G : gh = hg\}| \\
   &\quad = |G| \cdot s
   \end{aligned}
   $$
   이다.

(1)은 순열 표현과 궤도의 개수의 (2)의 둘째 등식과 같은 등식이다. 거기서는 지표로 증명했고, 여기서는 표현을 쓰지 않고 증명한다. "번사이드 정리"라고도 불리는 [[burnside-paqb-theorem|번사이드의 p^a q^b 정리]]와는 다른 정리이다.
:::

:::english
Let $G$ be a finite group with identity $e$ acting on a finite set $X$. Actions, orbits and transitive actions, the stabilizers $G_x$ and the sets $X^g = \{x \in X : g \cdot x = x\}$ of fixed points, conjugacy classes, sums $\sum_{g \in G}$ over a finite set and the number of elements $|A|$ are those of the corresponding entries. As in the entry on permutation representations and the number of orbits, the number of elements of the set $\{G \cdot x : x \in X\}$ of orbits is called the number of orbits of the action and is denoted $r$.

The following hold.

1. (Burnside's lemma)
   $$
   \sum_{g \in G} |X^g| = |G| \cdot r.
   $$
   That is, the number of orbits is the average number of fixed points of the elements of $G$.
2. (Elements without fixed points) If the action is transitive and $X$ has two distinct elements, then there is $g \in G$ with $X^g = \emptyset$.
3. (Conjugates of a proper subgroup) If $H$ is a subgroup of $G$ and $H \ne G$, then there is $g \in G$ with $g \notin aHa^{-1}$ for all $a \in G$. That is, the union of the conjugates of $H$ is not $G$.
4. (Commuting pairs) If $s$ is the number of conjugacy classes of $G$, then
   $$
   \begin{aligned}
   &|\{(g, h) \in G \times G : gh = hg\}| \\
   &\quad = |G| \cdot s.
   \end{aligned}
   $$

Equality (1) is the same as the second equality in (2) of the entry on permutation representations and the number of orbits. There it was proved with characters; here it is proved without representations. This is a different theorem from Burnside's $p^a q^b$ theorem, which is also called Burnside's theorem.
:::

## 직관

궤도의 개수를 직접 세려면 어떤 점들이 같은 궤도에 있는지를 일일이 따져야 합니다. 번사이드 보조정리는 이 일을 "군의 원소 하나가 점을 몇 개 고정하는가"라는 더 쉬운 셈으로 바꿉니다.

까닭은 표 하나로 볼 수 있습니다. 행에는 군의 원소 $g$를, 열에는 점 $x$를 적고, $g$가 $x$를 고정하는 칸에 표시를 합니다. 행마다 표시를 세면 고정점의 개수 $|X^g|$이고, 열마다 세면 안정자의 크기 $|G_x|$입니다. 한 궤도에 속한 열들만 모아 보면, 궤도가 클수록 안정자는 작아서 표시의 합이 늘 $|G|$입니다([[orbit-stabilizer-theorem|궤도–안정자 정리]]). 그래서 표시의 총수는 $|G|$에 궤도의 개수를 곱한 것입니다.

추이적이면 평균이 $1$입니다. 그런데 항등원은 모든 점을 고정하므로 점이 둘 이상이면 평균보다 많고, 그만큼 모자란 원소, 곧 고정점이 하나도 없는 원소가 있어야 합니다((2)). (3)은 이것을 잉여류의 집합에 쓴 것이고, (4)는 켤레 작용에 쓴 것입니다.

## 증명

:::idea
(1)은 [[double-counting|두 가지로 세기]]를 집합 $\{(g, x) : g \cdot x = x\}$에 쓰고, 점에 대한 합을 궤도별로 나눕니다. (2)는 모든 원소가 고정점을 가지면 합이 $|G|$보다 커진다는 것입니다. (3)은 $G/H$ 위의 왼쪽 곱 작용에, (4)는 켤레 작용에 앞의 번호를 씁니다.
:::

:::hint
(3)에서 $g$가 잉여류 $aH$를 고정한다는 것이 $g$와 $H$의 켤레에 대해 무엇을 뜻하는지 적어 보세요.
:::

:::proof
**(1)** $R = \{(g, x) \in G \times X : g \cdot x = x\}$라 하자. $g \in G$를 고정하면 $(g, x) \in R$인 $x$ 전체는 $X^g$이고, $x \in X$를 고정하면 $(g, x) \in R$인 $g$ 전체는 $G_x$이다. [[double-counting|두 가지로 세기]]의 (3)에 의해
$$
\sum_{g \in G} |X^g| = |R| = \sum_{x \in X} |G_x|
$$
이다. 궤도 전체의 집합을 $\mathcal{O}$라 하자. $x$에서의 값이 $G \cdot x$인 함수 $X \to \mathcal{O}$는 전사이므로 $\mathcal{O}$는 유한집합이다([[image-of-finite-set|유한집합의 상]]의 (1)). $O \in \mathcal{O}$이면 $G \cdot x = O$인 $x$ 전체는 $O$이다([[orbit-of-an-action|궤도]]의 (2)). 그래서 [[sum-over-a-finite-set|유한집합 위의 합]]의 (6)에 의해
$$
\begin{aligned}
\sum_{x \in X} |G_x| = \sum_{O \in \mathcal{O}} \sum_{x \in O} |G_x|
\end{aligned}
$$
이다. $O \in \mathcal{O}$라 하고 $O$의 원소 $x_0$을 하나 보자. 모든 $x \in O$에서 $G \cdot x = O$이므로 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해 $|O| \cdot |G_x| = |G| = |O| \cdot |G_{x_0}|$이고, $|O| \ne 0$이므로 $|G_x| = |G_{x_0}|$이다. 유한집합 위의 합의 (4)의 (iv)에 의해
$$
\sum_{x \in O} |G_x| = |O| \cdot |G_{x_0}| = |G|
$$
이다. 이것이 모든 $O \in \mathcal{O}$에서 성립하므로 다시 (4)의 (iv)에 의해 $\sum_{x \in X} |G_x| = |\mathcal{O}| \cdot |G| = |G| \cdot r$이다.

**(2)** 작용이 추이적이면 궤도는 $X$ 하나이므로(궤도의 (6)) $r = 1$이고, (1)에 의해 $\sum_{g \in G} |X^g| = |G|$이다. 모든 $g \in G$에서 $X^g \ne \emptyset$이라 하자. 그러면 모든 $g$에서 $|X^g| \ge 1$이고, [[stabilizer-and-fixed-points|안정자와 고정점]]의 (4)의 (i)에 의해 $|X^e| = |X| \ge 2$이다. 유한집합 위의 합의 (5)의 (ii), (4)의 (ii), (iv)에 의해
$$
\begin{aligned}
\sum_{g \in G} |X^g| &= |X^e| + \sum_{g \in G - \{e\}} |X^g| \\
&\ge 2 + (|G| - 1) \\
&> |G|
\end{aligned}
$$
가 되어 모순이다. 따라서 $X^g = \emptyset$인 $g$가 있다.

**(3)** $X = G/H$라 하고 $G$가 [[group-action-examples|군의 작용의 예]]의 (5)의 왼쪽 곱으로 $X$에 작용한다고 하자. $G$가 유한군이므로 $X$는 유한집합이고, 이 작용은 추이적이다(궤도의 (6)의 (다)). $H \ne G$이므로 $a \notin H$인 $a \in G$가 있고 $aH \ne H$이다. 곧 $X$에 서로 다른 두 원소가 있다. (2)에 의해 $X^g = \emptyset$인 $g \in G$가 있다. $a \in G$이면 $g$가 $aH$를 고정하지 않으므로 $g$는 $aH$의 안정자의 원소가 아니고, 안정자와 고정점의 (5)의 (iii)에 의해 그 안정자는 $aHa^{-1}$이다. 따라서 모든 $a \in G$에서 $g \notin aHa^{-1}$이다.

**(4)** $G$가 집합 $G$에 켤레로 작용한다고 하자(군의 작용의 예의 (4)의 (i)). [[class-equation|류 방정식]]의 (4)의 (i)에 의해 그 궤도는 정확히 켤레류이므로 궤도의 개수는 $s$이다. 안정자와 고정점의 (5)의 (iv)에 의해 $g$의 고정점 전체는 $\{h \in G : gh = hg\}$이다. (1)과 두 가지로 세기의 (1)에 의해
$$
\begin{aligned}
&|\{(g, h) \in G \times G : gh = hg\}| \\
&\quad = \sum_{g \in G} |\{h \in G : gh = hg\}| \\
&\quad = |G| \cdot s
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[두 원소짜리 부분집합 위의 S₄의 작용]
$S_4$가 $\{1, 2, 3, 4\}$의 원소 둘짜리 부분집합 여섯 개의 집합에 $\sigma \cdot \{a, b\} = \{\sigma(a), \sigma(b)\}$로 작용한다고 합시다. 작용은 추이적이므로 (1)에 의해 고정점의 개수를 모두 더하면 $24$이어야 합니다. 항등치환은 $6$개를 고정합니다. 호환 $(1\ 2)$는 $\{1, 2\}$와 $\{3, 4\}$를 고정하고, 호환은 $6$개이므로 $12$입니다. $(1\ 2)(3\ 4)$도 같은 두 부분집합만 고정하고 이런 치환은 $3$개이므로 $6$입니다. 길이 $3$이나 $4$인 순환치환은 아무것도 고정하지 않습니다. 합은 $6 + 12 + 6 = 24$입니다.
:::

:::example[A₄에서 고정점이 없는 원소]
$A_4$는 $\{1, 2, 3, 4\}$에 추이적으로 작용합니다. 항등치환은 $4$개, 길이 $3$인 순환치환 $8$개는 $1$개씩 고정하므로 합이 이미 $12 = |A_4|$입니다. 그래서 (1)에 의해 남은 세 원소는 고정점이 없어야 하고, 실제로 $(1\ 2)(3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4)(2\ 3)$이 그렇습니다. (3)의 말로 하면, 점 $4$의 안정자 $\{i, (1\ 2\ 3), (1\ 3\ 2)\}$의 켤레들은 이 세 원소를 덮지 못합니다.
:::

:::counterexample[무한군에서는 진부분군의 켤레가 군을 덮을 수 있다]
(3)에서 $G$가 유한군이라는 가정을 빼면 거짓이 되는 예가 있습니다. $G = GL_2(\mathbb{C})$이고 $H$가 위삼각행렬인 $G$의 원소 전체라 합시다. $H$는 $G$의 부분군이고 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이 들지 않으므로 $H \ne G$입니다. 그런데 [[complex-schur-triangularization|슈어 삼각화]]의 (2)에 의해 모든 $A \in G$는 유니터리 행렬 $Q$와 위삼각행렬 $T$로 $A = QTQ^*$이고, $Q^* = Q^{-1}$이므로 $T = Q^{-1}AQ$는 가역이고 $A \in QHQ^{-1}$입니다. 곧 $H$의 켤레들의 합집합이 $G$ 전체입니다.
:::

## 역사와 맥락

이 보조정리에는 번사이드의 이름이 붙어 있지만 번사이드가 처음 증명한 것은 아닙니다. Keller와 Trotter의 책은 프로베니우스가 알고 있었고 대부분은 코시도 알고 있었으며, 번사이드의 책에서 가장 찾기 쉬웠기 때문에 그 이름이 붙었다고 적습니다. 그래서 코시–프로베니우스 보조정리라고도 부릅니다.

## 확인 질문

:::check[$D_4$에서 서로 교환되는 순서쌍은 몇 개인가?]
$40$개입니다. $D_4$의 켤레류는 $\{e\}$, $\{r^2\}$, $\{r, r^3\}$, $\{s, r^2s\}$, $\{rs, r^3s\}$의 다섯 개이고, $|D_4| = 8$이므로 (4)에 의해 $8 \cdot 5 = 40$입니다. 여기서 $r$은 [[dihedral-group|이면체군]]의 회전입니다. 직접 세어도 같습니다. $e$와 $r^2$은 여덟 원소 모두와 교환되고, 나머지 여섯 원소는 [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (5)에 의해 각각 네 원소와 교환되므로 $2 \cdot 8 + 6 \cdot 4 = 40$입니다.
:::

:::check[$X = \emptyset$이거나 $G$가 자명군이면 (1)은 무엇을 말하는가?]
$X = \emptyset$이면 모든 $X^g$가 공집합이고 궤도도 없으므로 $0 = |G| \cdot 0$입니다. $G = \{e\}$이면 왼쪽은 $|X^e| = |X|$ 하나이고 궤도는 원소 하나짜리 집합들이므로 $|X| = 1 \cdot |X|$입니다.
:::
