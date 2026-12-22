---
title: 헬리의 정리
title_en: Helly's Theorem
aliases: [헬리 정리, Helly theorem]
kind: theorem
field: convex-geometry
msc: ["52A35", "52A20"]
level: undergrad
summary: ℝⁿ 의 볼록집합이 유한 개이고 n + 1 개 이상일 때, 어느 n + 1 개를 뽑아도 공통점이 있으면 전체에 공통점이 있다. n 개씩 만나는 것으로는 부족하다는 것도 보인다. 집합의 개수에 대한 귀납에서 하나씩 뺀 집합들의 공통점에 라돈의 정리를 써서 증명한다.
requires: [set, subset, set-operations, function, image-and-preimage, family-of-sets, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, mathematical-induction, finite-preimages-lemma, real-function-space, standard-basis, convex-set, geometric-simplex, convex-hull-of-a-set, caratheodory-theorem-for-convex-hulls, radon-theorem]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.4 Radon's and Helly's Theorems and Centerpoints, Theorem 2.7 과 증명, pp.19–20"
    checked: original
    note: "출처는 차원이 m 인 아핀공간의 볼록집합의 가족 K_1, …, K_n 에서 n ≥ m + 2 이고 어느 m + 1 개도 만나면 전체가 만난다고 진술한다. 증명은 개수에 대한 귀납이고, 집합 하나씩을 뺀 교집합 C_i 가운데 둘이 만나면 끝난다고 한 뒤, 모두 서로소일 때 C_i 마다 점 a_i 를 뽑아 라돈의 정리를 쓴다. 이 항목은 라돈의 정리를 점이 겹쳐도 되는 목록 꼴로 쓰므로 그 경우를 나누지 않는다. 개수가 m + 1 이면 가정이 곧 결론이라는 것은 출처의 증명이 귀납의 시작으로 쓰고, 이 항목은 그 경우도 진술에 넣었다."
  - ref: mathlib4-convexity
    loc: "Convex/Radon.lean:18–23 (머리말), 82–89 (helly_theorem'), 138–145 (helly_theorem), 153–159 (helly_theorem_set'), 168–176 (helly_theorem_set)"
    checked: original
    note: "출처는 첨자가 붙은 가족의 꼴(helly_theorem', helly_theorem)과 집합들의 유한집합의 꼴(helly_theorem_set', helly_theorem_set)을 따로 진술한다. 이 항목의 (1)과 (2)가 그 두 꼴이다. 작은따옴표가 붙은 꼴은 d + 1 개 이하의 집합마다 만난다고 가정하고 집합의 개수에 조건을 두지 않으며, 붙지 않은 꼴은 집합이 d + 1 개 이상이고 꼭 d + 1 개마다 만난다고 가정한다. 이 항목의 가정은 뒤의 꼴이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이다. 볼록집합은 [[convex-set|볼록집합]]의 것이고, 유한집합 $I$의 원소의 개수를 $|I|$로 쓴다. 다음이 성립한다.

1. (첨자가 붙은 꼴) $I$가 유한집합이고 $|I| \ge n + 1$이며, $i \in I$마다 $\mathbb{R}^n$의 볼록집합 $K_i$가 정해져 있다고 하자. $K_i$ 가운데 같은 것이 있어도 된다. $|J| = n + 1$인 모든 $J \subseteq I$에 대하여, 모든 $i \in J$에서 $x \in K_i$인 $x \in \mathbb{R}^n$이 있다고 하자. 그러면 모든 $i \in I$에서 $x \in K_i$인 $x \in \mathbb{R}^n$이 있다.
2. (집합족의 꼴) $\mathcal{K}$가 $\mathbb{R}^n$의 볼록집합들로 이루어진 [[family-of-sets|집합족]]이고 유한집합이며 원소가 $n + 1$개 이상이라 하자. 원소가 $n + 1$개인 모든 $\mathcal{J} \subseteq \mathcal{K}$에서 $\bigcap \mathcal{J} \ne \emptyset$이면 $\bigcap \mathcal{K} \ne \emptyset$이다.
3. ($n$개씩 만나는 것으로는 부족하다) $\mathbb{R}^n$의 볼록집합 $n + 1$개로 이루어진 집합족 $\mathcal{K}$가 있어, 원소가 $n$개인 모든 $\mathcal{J} \subseteq \mathcal{K}$에서 $\bigcap \mathcal{J} \ne \emptyset$이지만 $\bigcap \mathcal{K} = \emptyset$이다.
:::

:::english
$n$ is a natural number. Convex sets are as in the entry on convex sets, and the number of elements of a finite set $I$ is written $|I|$. The following hold.

1. (Indexed form) Let $I$ be a finite set with $|I| \ge n + 1$, and for each $i \in I$ let a convex set $K_i \subseteq \mathbb{R}^n$ be given. Some of the $K_i$ may be equal. Suppose that for every $J \subseteq I$ with $|J| = n + 1$ there is $x \in \mathbb{R}^n$ with $x \in K_i$ for all $i \in J$. Then there is $x \in \mathbb{R}^n$ with $x \in K_i$ for all $i \in I$.
2. (Form for families of sets) Let $\mathcal{K}$ be a finite family of convex subsets of $\mathbb{R}^n$ with at least $n + 1$ members. If $\bigcap \mathcal{J} \ne \emptyset$ for every $\mathcal{J} \subseteq \mathcal{K}$ with $n + 1$ members, then $\bigcap \mathcal{K} \ne \emptyset$.
3. (Meeting $n$ at a time is not enough) There is a family $\mathcal{K}$ of $n + 1$ convex subsets of $\mathbb{R}^n$ such that $\bigcap \mathcal{J} \ne \emptyset$ for every $\mathcal{J} \subseteq \mathcal{K}$ with $n$ members, but $\bigcap \mathcal{K} = \emptyset$.
:::

## 직관

직선 위의 닫힌구간 유한 개가 둘씩 만나면 모두가 함께 만납니다. 왼쪽 끝이 가장 오른쪽에 있는 구간을 고르면, 그 왼쪽 끝이 다른 모든 구간에 들기 때문입니다. 평면에서는 둘씩 만나는 것으로 모자랍니다. 삼각형의 세 변은 둘씩 꼭짓점에서 만나지만 셋이 함께 만나는 점은 없습니다. 헬리의 정리는 평면에서는 셋씩, $\mathbb{R}^n$에서는 $n + 1$개씩 만나면 충분하다고 말합니다. 집합이 천 개여도 확인할 것은 $n + 1$개씩의 만남뿐입니다.

평면의 볼록집합 네 개를 생각하면 증명이 보입니다. 셋씩 만난다고 하면, 네 집합에서 하나씩 뺄 때마다 나머지 셋의 공통점이 하나씩 생겨 점이 네 개 나옵니다. $K_i$를 뺐을 때의 점 $p(i)$는 나머지 세 집합에 모두 들고, $K_i$에는 들지 않을 수 있습니다. 이 네 점을 라돈의 정리로 두 무리로 갈라 볼록 껍질이 만나는 점 $z$를 잡습니다. 어느 집합 $K_i$를 보아도, 두 무리 가운데 $p(i)$가 속하지 않은 무리의 점은 모두 $K_i$에 들고, $K_i$가 볼록이므로 그 무리의 볼록 껍질, 특히 $z$도 $K_i$에 듭니다.

## 증명

:::idea
$|I|$에 대한 귀납이다. 하나씩 뺀 집합들의 공통점 $p(i)$를 유한 개의 존재로 모아 목록 $p : I \to \mathbb{R}^n$을 만들고, 라돈의 정리로 얻은 만나는 점이 모든 $K_i$에 든다는 것을 보인다. (3)은 단체의 꼭짓점을 하나씩 뺀 면들이다.
:::

:::hint
라돈의 정리로 $I = I_1 \cup I_2$와 $z \in \operatorname{conv} p(I_1) \cap \operatorname{conv} p(I_2)$를 얻었다고 합시다. $i \in I_1$이면 $I_2$의 모든 $j$에서 $j \ne i$이므로 $p(j) \in K_i$입니다.
:::

:::proof
**(1)의 증명.** $m \ge n + 1$인 자연수 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로, $|I| = m$인 모든 유한집합 $I$와 (1)의 가정을 만족하는 모든 볼록집합의 가족에 대하여 결론이 성립함을 보인다. $m = n + 1$이면 가정에 $J = I$를 쓰면 된다.

$m$에서 성립한다고 하고 $|I| = m + 1$이라 하자. $i \in I$마다 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $I - \{i\}$는 원소를 $m$개 갖는다. $|J| = n + 1$인 $J \subseteq I - \{i\}$는 $I$의 부분집합이기도 하므로 $K_j$($j \in I - \{i\}$)들은 (1)의 가정을 만족하고, 귀납 가정에 의해 모든 $j \in I - \{i\}$에서 $x \in K_j$인 $x \in \mathbb{R}^n$이 있다. 이것이 모든 $i \in I$에서 성립하므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해, $i \ne j$인 모든 $i, j \in I$에서 $p(i) \in K_j$인 함수 $p : I \to \mathbb{R}^n$이 있다.

$|I| = m + 1 \ge n + 2$이므로 [[radon-theorem|라돈의 정리]]의 (1)에 의해 $I = I_1 \cup I_2$이고 $I_1 \cap I_2 = \emptyset$인 공집합이 아닌 $I_1$, $I_2$와 점 $z \in \operatorname{conv} p(I_1) \cap \operatorname{conv} p(I_2)$가 있다. $i \in I$라 하자. $i \in I_1$이면 모든 $j \in I_2$에서 $j \ne i$이므로 $p(j) \in K_i$이다. 곧 $p(I_2) \subseteq K_i$이고 $K_i$가 볼록이므로 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 (2)의 (ii)에 의해 $z \in \operatorname{conv} p(I_2) \subseteq K_i$이다. $i \in I_2$이면 $I_1$과 $I_2$의 자리를 바꾼 같은 논증으로 $z \in \operatorname{conv} p(I_1) \subseteq K_i$이다. 따라서 $z$는 모든 $K_i$에 든다.

**(2)의 증명.** (1)에 $I = \mathcal{K}$, $K_D = D$($D \in \mathcal{K}$)를 쓴다. $\bigcap \mathcal{J} \ne \emptyset$은 모든 $D \in \mathcal{J}$에서 $x \in D$인 $x \in \mathbb{R}^n$이 있다는 말이고, $\mathcal{K}$에 대해서도 같다.

**(3)의 증명.** $A = \{0_{\mathbb{R}^n}, e_1, \dots, e_n\}$이라 하자. 여기서 $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이다. [[caratheodory-theorem-for-convex-hulls|볼록 껍질의 카라테오도리 정리]]의 (3)에 의해 $A$는 원소를 $n + 1$개 갖고 기하적으로 독립이다. $n \ge 1$이므로 $a \in A$마다 $A - \{a\}$는 원소를 $n$개 갖는 공집합이 아닌 집합이고, $D_a = \operatorname{conv}(A - \{a\})$는 볼록이다. [[geometric-simplex|기하적 단체]]의 (2)의 (ii)에 의해 $D_a$는 $\operatorname{conv} A$의 점 가운데 $a$에서의 무게중심 좌표가 $0$인 점 전체이다.

$\mathcal{K} = \{D_a : a \in A\}$로 두자. $a, b \in A$이고 $a \ne b$이면 $b \in A - \{a\} \subseteq D_a$이지만, $b$의 $b$에서의 무게중심 좌표는 $1$이므로 $b \notin D_b$이다. 따라서 $D_a \ne D_b$이고 $\mathcal{K}$는 원소를 $n + 1$개 갖는다. 원소가 $n$개인 $\mathcal{J} \subseteq \mathcal{K}$는 $\mathcal{K}$에서 원소 하나 $D_b$를 뺀 것이고, $a \ne b$인 모든 $a \in A$에서 $b \in D_a$이므로 $b \in \bigcap \mathcal{J}$이다. 한편 $x \in \bigcap \mathcal{K}$이면 $x$의 무게중심 좌표가 모두 $0$이어서 합이 $1$일 수 없다. 따라서 $\bigcap \mathcal{K} = \emptyset$이다.
:::

## 예시와 반례

:::example[둘씩 만나는 구간]
$n = 1$이면 정리는 직선 위의 볼록집합 유한 개가 둘씩 만나면 모두 만난다는 것입니다. 성분이 각각 $[0, 4]$, $[3, 7]$, $[1, 3]$에 드는 점들의 집합 세 개는 둘씩 만나고, 셋 모두에 드는 점은 성분이 $3$인 점입니다.
:::

:::counterexample[볼록이 아닌 집합]
$n = 1$에서 $K_1 = \{0, e_1\}$, $K_2 = \{e_1, 2e_1\}$, $K_3 = \{0, 2e_1\}$은 둘씩 만나지만 셋의 공통점은 없습니다. 여기서 $0$은 $\mathbb{R}^1$의 영벡터입니다. 세 집합은 모두 볼록이 아닙니다. 증명에서 볼록이라는 가정은 $p(I_2) \subseteq K_i$에서 $\operatorname{conv} p(I_2) \subseteq K_i$를 얻는 데 쓰입니다.
:::

:::counterexample[평면에서 둘씩 만나는 세 직선]
$\mathbb{R}^2$의 세 직선 $\{x : x_1 = 0\}$, $\{x : x_2 = 0\}$, $\{x : x_1 + x_2 = 1\}$은 둘씩 $(0, 0)$, $(0, 1)$, $(1, 0)$에서 만나지만 셋의 공통점은 없습니다. (3)의 $n = 2$인 경우는 이 세 직선이 만드는 삼각형의 세 변입니다.
:::

:::counterexample[집합이 n 개 이하일 때]
$\mathbb{R}^2$에서 $K_1 = \{(0, 0)\}$, $K_2 = \{(1, 0)\}$이면 $|I| = 2$이고, 원소가 $n + 1 = 3$개인 $J \subseteq I$는 없으므로 (1)의 만남에 관한 가정은 저절로 참입니다. 그러나 두 집합은 만나지 않습니다. 조건 $|I| \ge n + 1$이 필요한 까닭입니다.
:::

## 확인 질문

:::check[평면의 볼록집합 백 개]
$\mathbb{R}^2$의 서로 다른 볼록집합 $100$개가 모두 만나는지 알려면, 몇 개씩 만나는지를 확인하면 충분합니까?

---

$n = 2$이므로 세 개씩 만나는지 확인하면 충분합니다. $100$개에서 $3$개를 뽑는 경우마다 공통점이 있는지 보면 됩니다. 거꾸로 전체에 공통점이 있으면 세 개씩도 만나므로, 이 확인으로 답이 정해집니다.
:::

:::check[하나를 뺀 공통점]
증명에서 $p(i)$가 $K_i$에도 들면 어떻게 됩니까?

---

그 $p(i)$가 이미 모든 $K_j$에 드는 점이므로 결론이 바로 성립합니다. 그러나 증명은 이 경우를 따로 다루지 않아도 됩니다. $p(i) \in K_i$인지는 어디에도 쓰지 않았기 때문입니다.
:::
