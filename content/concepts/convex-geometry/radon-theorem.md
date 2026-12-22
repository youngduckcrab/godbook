---
title: 라돈의 정리
title_en: Radon's Theorem
aliases: [라돈 정리, 라돈 분할, Radon theorem, Radon partition]
kind: theorem
field: convex-geometry
msc: ["52A35", "52A20"]
level: undergrad
summary: ℝⁿ 에 점이 n + 2 개 이상 있으면, 그 점들을 볼록 껍질이 서로 만나는 두 무리로 나눌 수 있다. 같은 점이 여러 번 나오는 목록에서도 성립한다. n + 1 개로는 안 될 수 있다. 점에 마지막 성분 1 을 붙인 벡터들의 일차종속 관계를 계수의 부호로 갈라 증명한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, image-and-preimage, finite-set, number-of-elements-is-unique, order-properties-of-reals, vector-space-over-a-field, real-function-space, standard-basis, free-module-on-a-finite-set, finite-sum-of-vectors, linear-independence, dimension, independent-and-spanning-bounds, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, geometric-simplex, convex-hull-of-a-set, caratheodory-theorem-for-convex-hulls]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "2.4 Radon's and Helly's Theorems and Centerpoints, Theorem 2.6 과 증명, pp.18–19"
    checked: original
    note: "출처는 차원이 m 인 아핀공간의 부분집합 X 의 점이 m + 2 개 이상이면 X 를 공집합이 아닌 서로소인 두 부분집합 X_1, X_2 로 나누어 두 볼록 껍질이 만나게 할 수 있다고 진술한다. X 는 무한집합이어도 되고, 이 항목의 (2)가 그 꼴이다. 증명은 아핀 종속의 계수 μ 를 부호로 가르고, 계수가 0 인 점은 X_2 에 넣는다. 이 항목의 (1)의 증명도 계수가 양수인 자리와 0 이하인 자리로 가른다. (1)은 점이 겹쳐도 되는 목록에서 진술하는데, 출처의 Theorem 2.6 은 집합으로만 진술한다. 아핀 종속인 계수를 얻는 단계를 출처는 다른 책의 보조정리로 인용하고, 이 항목은 ℝⁿ⁺¹ 의 일차종속으로 얻는다."
  - ref: mathlib4-convexity
    loc: "Convex/Radon.lean:15–16 (머리말), 39–46 (radon_partition)"
    checked: original
    note: "출처는 아핀 독립이 아닌 점의 가족 f : ι → E 에 대하여, 첨자의 집합 I 가 있어 I 의 상과 I 의 여집합의 상의 볼록 껍질이 만난다고 진술한다. 가족이므로 같은 점이 여러 번 나와도 되고, 이 항목의 (1)이 그와 같은 목록 꼴이다. 출처의 정리는 점의 개수 대신 아핀 종속을 가정하고, 차원이 d 이면 d + 2 개의 점은 늘 아핀 종속이라 이렇게 나뉜다는 것은 정리에 붙은 설명에 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$은 자연수이고 $e_1, \dots, e_n$은 $\mathbb{R}^n$의 [[standard-basis|표준기저]], $0_{\mathbb{R}^n}$은 영벡터이다. 볼록 껍질 $\operatorname{conv} S$와 볼록 계수는 [[convex-hull-of-a-set|부분집합의 볼록 껍질]]의 것이고, "기하적으로 독립"은 [[geometric-simplex|기하적 단체]]의 것이다. 유한집합 $I$의 원소의 개수를 $|I|$로 쓰고, 함수 $p : I \to \mathbb{R}^n$과 $J \subseteq I$에 대하여 $p(J)$는 [[image-and-preimage|상]]이다. 다음이 성립한다.

1. (목록 꼴) $I$가 유한집합이고 $|I| \ge n + 2$이며 $p : I \to \mathbb{R}^n$이 함수라 하자. $p$는 단사가 아니어도 된다. 그러면 $I = I_1 \cup I_2$, $I_1 \cap I_2 = \emptyset$이고 $I_1$과 $I_2$가 둘 다 공집합이 아니며
   $$
   \operatorname{conv} p(I_1) \cap \operatorname{conv} p(I_2) \ne \emptyset
   $$
   인 $I_1$, $I_2$가 있다.
2. (집합 꼴) $X \subseteq \mathbb{R}^n$이 원소가 $n + 2$개인 부분집합을 가지면, $X = X_1 \cup X_2$, $X_1 \cap X_2 = \emptyset$이고 둘 다 공집합이 아니며 $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 \ne \emptyset$인 $X_1$, $X_2$가 있다. $X$는 무한집합이어도 된다.
3. ($n + 1$개로는 안 될 수 있다) $X = \{0_{\mathbb{R}^n}, e_1, \dots, e_n\}$은 원소를 $n + 1$개 갖지만, 공집합이 아니고 서로소인 모든 $X_1, X_2 \subseteq X$에 대하여 $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 = \emptyset$이다.
:::

:::english
$n$ is a natural number, $e_1, \dots, e_n$ is the standard basis of $\mathbb{R}^n$ and $0_{\mathbb{R}^n}$ is the zero vector. The convex hull $\operatorname{conv} S$ and convex coefficients are as in the entry on convex hulls of subsets, and "geometrically independent" is as in the entry on geometric simplices. The number of elements of a finite set $I$ is written $|I|$, and for a function $p : I \to \mathbb{R}^n$ and $J \subseteq I$, $p(J)$ is the image. The following hold.

1. (List form) Let $I$ be a finite set with $|I| \ge n + 2$ and $p : I \to \mathbb{R}^n$ a function, which need not be injective. Then there are nonempty sets $I_1$, $I_2$ with $I = I_1 \cup I_2$, $I_1 \cap I_2 = \emptyset$ and
   $$
   \operatorname{conv} p(I_1) \cap \operatorname{conv} p(I_2) \ne \emptyset.
   $$
2. (Set form) If $X \subseteq \mathbb{R}^n$ has a subset with $n + 2$ elements, then there are nonempty sets $X_1$, $X_2$ with $X = X_1 \cup X_2$, $X_1 \cap X_2 = \emptyset$ and $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 \ne \emptyset$. The set $X$ may be infinite.
3. ($n + 1$ points may not suffice) The set $X = \{0_{\mathbb{R}^n}, e_1, \dots, e_n\}$ has $n + 1$ elements, but $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 = \emptyset$ for all nonempty disjoint $X_1, X_2 \subseteq X$.
:::

## 직관

평면에 서로 다른 점 네 개를 찍어 봅시다. 네 점이 볼록 사각형의 꼭짓점이면 두 대각선이 만나고, 한 점이 나머지 셋이 만드는 삼각형 안에 있으면 그 한 점과 삼각형이 만납니다. 네 점이 한 직선 위에 있어도 가운데 있는 점이 두 점 사이에 들어갑니다. 어느 경우든 네 점을 두 무리로 갈라 볼록 껍질끼리 만나게 할 수 있습니다. 라돈의 정리는 차원 $n$에서 $n + 2$개의 점이면 언제나 이런 일이 일어난다고 말합니다.

까닭은 관계식 하나에 있습니다. 점이 $n + 2$개이면 합이 $0$인 계수 $c$로 $\sum c(i)\,p(i) = 0_{\mathbb{R}^n}$인 관계가 있습니다. 양수인 계수의 항을 왼쪽에 두고 나머지를 오른쪽으로 옮기면, 양쪽의 계수는 모두 $0$ 이상이고 그 합이 같습니다. 그 합으로 나누면 왼쪽은 한 무리의 볼록 결합, 오른쪽은 다른 무리의 볼록 결합이고, 둘은 같은 점입니다.

(3)의 점 $n + 1$개는 기하적으로 독립이라 그런 관계식이 없습니다. 삼각형의 세 꼭짓점을 어떻게 둘로 갈라도 꼭짓점 하나와 마주 보는 변으로 갈라질 뿐이고, 둘은 만나지 않습니다.

## 증명

:::idea
점 $p(i)$에 $n + 1$번째 성분 $1$을 붙인 $\mathbb{R}^{n+1}$의 벡터들은 개수가 차원보다 많으므로 일차종속이다. 이 관계는 $\sum c(i)\,p(i) = 0_{\mathbb{R}^n}$과 $\sum c(i) = 0$을 함께 준다. 계수의 부호로 $I$를 가른다.
:::

:::hint
$I_1 = \{i : c(i) > 0\}$, $I_2 = \{i : c(i) \le 0\}$로 두고 $\sigma = \sum_{i \in I_1} c(i)$로 나누어 보십시오. $\sum c(i) = 0$이고 $c$의 값이 모두 $0$은 아니므로 $\sigma > 0$입니다.
:::

:::proof
실숫값 함수의 합에 관한 번호는 [[sum-over-a-finite-set|유한집합 위의 합]](아래에서 "실수의 합")의 것이고, $\mathbb{R}^n$에서의 합에 관한 번호는 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]](아래에서 "군의 합")의 것이다. [[vector-space-over-a-field|체 위의 벡터공간]]의 (2)에 의해 $\mathbb{R}^n$에 군의 합 (6)의 (ii)를 쓸 수 있다.

**(1)의 증명.** $N = |I|$라 하고 전단사 $h : \{1, \dots, N\} \to I$를 하나 잡는다. $k \in \{1, \dots, N\}$마다 $q_k \in \mathbb{R}^{n+1}$을 $j \le n$에서의 값이 $p(h(k))_j$이고 $n + 1$에서의 값이 $1$인 원소로 정한다. [[dimension|유한차원과 차원]]의 4에 의해 $\dim \mathbb{R}^{n+1} = n + 1 < N$이므로 [[independent-and-spanning-bounds|일차독립인 열과 생성하는 열의 길이]]의 1에 의해 열 $q_1, \dots, q_N$은 [[linear-independence|일차종속]]이다. 곧 모두 $0$은 아닌 실수 $\alpha_1, \dots, \alpha_N$이 있어 $\alpha_1 q_1 + \cdots + \alpha_N q_N = 0_{\mathbb{R}^{n+1}}$이다. $c(h(k)) = \alpha_k$로 함수 $c : I \to \mathbb{R}$를 정한다. [[standard-basis|ℝⁿ의 표준기저]]의 1에 의해 이 합의 $j$에서의 값은 $\alpha_1 (q_1)_j + \cdots + \alpha_N (q_N)_j$이고, 실수의 합 (2)의 (ii)와 (3)에 의해
$$
\begin{aligned}
\sum_{i \in I} c(i)\,p(i)_j &= 0 \quad (1 \le j \le n), \\
\sum_{i \in I} c(i) &= 0
\end{aligned}
$$
이다. [[free-module-on-a-finite-set|유한집합 위의 자유 가군]]의 (8)의 (ii)와 (2)에 의해 $\mathbb{R}^n$에서의 유한 합의 $j$에서의 값은 항들의 $j$에서의 값의 합이므로, 앞의 식들은 $\sum_{i \in I} c(i)\,p(i) = 0_{\mathbb{R}^n}$이라는 말이다.

$I_1 = \{i \in I : c(i) > 0\}$, $I_2 = \{i \in I : c(i) \le 0\}$으로 둔다. $I = I_1 \cup I_2$이고 $I_1 \cap I_2 = \emptyset$이다. $\sigma = \sum_{i \in I_1} c(i)$로 두면 실수의 합 (5)의 (ii)에 의해 $\sigma = \sum_{i \in I_2} (-c(i))$이다. $c(i_0) \ne 0$인 $i_0 \in I$가 있다. $c(i_0) > 0$이면 $i_0 \in I_1$이고 실수의 합 (5)의 (iii)에 의해 $\sigma \ge c(i_0) > 0$이다. $c(i_0) < 0$이면 $i_0 \in I_2$이고 같은 방법으로 $\sigma \ge -c(i_0) > 0$이다. 어느 경우든 $\sigma > 0$이고, 빈 집합 위의 합은 $0$이므로 $I_1$과 $I_2$는 둘 다 공집합이 아니다.

$t_1(i) = \sigma^{-1} c(i)$($i \in I_1$)와 $t_2(i) = \sigma^{-1}(-c(i))$($i \in I_2$)는 $0$ 이상이고, 실수의 합 (4)의 (i)에 의해 각각 합이 $1$이므로 $I_1$과 $I_2$ 위의 볼록 계수이다. 군의 합 (7)의 (ii)에 의해 $\sum_{i \in I_1} c(i)\,p(i) + \sum_{i \in I_2} c(i)\,p(i) = 0_{\mathbb{R}^n}$이므로, 군의 합 (4)의 (i)과 (6)의 (ii)에 의해
$$
\sum_{i \in I_1} t_1(i)\,p(i) = \sum_{i \in I_2} t_2(i)\,p(i)
$$
이다. 부분집합의 볼록 껍질의 (3)의 (i)에 의해 왼쪽은 $\operatorname{conv} p(I_1)$에, 오른쪽은 $\operatorname{conv} p(I_2)$에 들므로 두 집합은 만난다.

**(2)의 증명.** $Y \subseteq X$가 원소를 $n + 2$개 갖는다고 하자. $I = Y$, $p(y) = y$에 (1)을 써서 $Y = Y_1 \cup Y_2$인 공집합이 아닌 서로소인 $Y_1$, $Y_2$를 얻는다. $\operatorname{conv} Y_1 \cap \operatorname{conv} Y_2 \ne \emptyset$이다. $X_1 = Y_1$, $X_2 = X - Y_1$로 두면 $X = X_1 \cup X_2$이고 $X_1 \cap X_2 = \emptyset$이며 $Y_2 \subseteq X_2$이다. 따라서 둘 다 공집합이 아니고, 부분집합의 볼록 껍질의 (2)의 (v)에 의해 $\operatorname{conv} Y_2 \subseteq \operatorname{conv} X_2$이므로 $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 \ne \emptyset$이다.

**(3)의 증명.** [[caratheodory-theorem-for-convex-hulls|볼록 껍질의 카라테오도리 정리]]의 (3)에 의해 $X$는 원소를 $n + 1$개 갖고 기하적으로 독립이다. 따라서 기하적 단체의 (2)의 (iii)에 의해, $X$의 공집합이 아닌 부분집합 $X_1$, $X_2$가 서로소이면 $\operatorname{conv} X_1 \cap \operatorname{conv} X_2 = \emptyset$이다.
:::

## 예시와 반례

:::example[삼각형 안의 한 점]
$\mathbb{R}^2$의 네 점 $(0, 0), (4, 0), (0, 4), (1, 1)$에서는 $(1, 1) = \tfrac{1}{2}(0, 0) + \tfrac{1}{4}(4, 0) + \tfrac{1}{4}(0, 4)$입니다. 그래서 $X_1 = \{(1, 1)\}$과 나머지 세 점의 집합 $X_2$의 볼록 껍질은 $(1, 1)$에서 만납니다. 증명의 계수는 차례로 $c = -2, -1, -1, 4$로 잡을 수 있습니다. 합은 $0$이고 $-(4, 0) - (0, 4) + 4(1, 1) = (0, 0)$입니다.
:::

:::example[같은 점이 두 번 나오는 목록]
$p(i) = p(j)$이고 $i \ne j$이면 $I_1 = \{i\}$, $I_2 = I - \{i\}$로 바로 나뉩니다. 점 $p(i)$가 $\operatorname{conv} p(I_1)$과 $\operatorname{conv} p(I_2)$에 함께 들기 때문입니다. (1)을 목록으로 진술하면 이런 경우를 따로 떼어 말하지 않아도 됩니다.
:::

:::counterexample[정사각형의 네 꼭짓점을 이웃한 두 점씩 가르기]
$\mathbb{R}^2$에서 $X_1 = \{(0, 0), (1, 0)\}$, $X_2 = \{(0, 1), (1, 1)\}$이면 볼록 껍질은 둘째 성분이 각각 $0$과 $1$인 두 선분이므로 만나지 않습니다. 네 점을 아무렇게나 갈라도 된다는 뜻이 아니라, 알맞게 가르는 방법이 있다는 것이 정리입니다. 여기서는 대각선끼리 $\{(0, 0), (1, 1)\}$과 $\{(1, 0), (0, 1)\}$로 가르면 $(\tfrac{1}{2}, \tfrac{1}{2})$에서 만납니다.
:::

## 확인 질문

:::check[직선 위의 세 점]
$n = 1$일 때 정리는 무엇을 말합니까? $\mathbb{R}^1$의 서로 다른 세 점에서 두 무리를 찾아보십시오.

---

$n + 2 = 3$입니다. 세 점의 성분이 $a < b < c$이면 $b$는 $a$와 $c$를 잇는 선분 위에 있으므로, 가운데 점 하나와 양 끝의 두 점으로 가르면 볼록 껍질이 가운데 점에서 만납니다.
:::

:::check[계수가 0 인 자리]
증명에서 $c(i) = 0$인 $i$를 $I_2$가 아니라 $I_1$에 넣어도 됩니까?

---

됩니다. 계수가 $0$인 항은 어느 쪽 합에 넣어도 합을 바꾸지 않습니다. 필요한 것은 $c(i) > 0$인 $i$가 모두 $I_1$에, $c(i) < 0$인 $i$가 모두 $I_2$에 들어 두 볼록 계수가 $0$ 이상이 되는 것입니다.
:::
