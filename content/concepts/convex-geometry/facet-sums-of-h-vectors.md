---
title: 패싯의 h-벡터의 합
title_en: Sums of the h-Vectors of the Facets
aliases: [패싯의 h-벡터, 단순 다포체의 면의 h-벡터 비교, h-vectors of facets, facet sum of h-vectors]
kind: lemma
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "단순 다포체의 패싯마다 h-벡터를 구해 모두 더하면 다포체의 h-벡터의 이웃한 두 성분으로 적힌다. 면의 h-벡터의 성분은 다포체의 같은 번호의 성분을 넘지 않는다. 둘을 합치면 h-벡터의 다음 성분을 앞 성분으로 누르는 부등식이 나온다."
requires: [counting-by-fibres, sum-over-a-finite-set, polytope, face-of-a-polytope, simple-and-simplicial-polytopes, euler-relation-for-polytopes, linear-functions-separating-vertices, h-vector-of-a-simple-polytope, dehn-sommerville-relations]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.4 절, Theorem 7.14 와 그 뒤의 글, p.134"
    checked: original
    note: "출처는 단체 다포체의 h_k 의 위 한계를 진술하고 증명은 싣지 않으며, 그 증명이 껍질 벗기기(shelling)를 쓰고 꼭짓점의 링크의 h-수를 살핀다고 적는다. 이 항목은 극쌍대 쪽에서 링크 대신 단순 다포체의 패싯을 쓴다. (1)–(3)의 식은 이 출처에 적혀 있지 않다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = d \ge 1$인 [[simple-and-simplicial-polytopes|단순 다포체]]이다. $d < n$이어도 된다. 면과 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이다. $F_1, \dots, F_l$을 $P$의 서로 다른 패싯 전부라 하자. $h_i(P)$는 [[h-vector-of-a-simple-polytope|단순 다포체의 h-벡터]]의 성분이다. 단순 다포체의 공집합이 아닌 면은 단순 다포체이므로 $h_i(F_j)$($0 \le i \le d - 1$)도 정해진다.

1. (패싯의 합) 모든 $i \in \{0, 1, \dots, d - 1\}$에서
   $$
   \begin{aligned}
   \sum_{j=1}^{l} h_i(F_j) &= (i + 1)\,h_{i+1}(P) \\
   &\quad + (d - i)\,h_i(P)
   \end{aligned}
   $$
   이다.
2. (면의 성분은 넘지 않는다) $F$가 $P$의 공집합이 아닌 $k$차원 면이면 모든 $i \in \{0, 1, \dots, k\}$에서 $h_i(F) \le h_i(P)$이다.
3. (다음 성분의 위 한계) 모든 $i \in \{0, 1, \dots, d - 1\}$에서
   $$
   (i + 1)\,h_{i+1}(P) \le (l - d + i)\,h_i(P)
   $$
   이다. 여기서 $l$은 $P$의 패싯의 수이다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a simple polytope with $\dim P = d \ge 1$; $d < n$ is allowed. Faces and facets are those of the entry on faces of a polytope. Let $F_1, \dots, F_l$ be all the distinct facets of $P$. $h_i(P)$ are the entries of the $h$-vector of a simple polytope. Nonempty faces of a simple polytope are simple polytopes, so $h_i(F_j)$ ($0 \le i \le d - 1$) is defined as well.

1. (Sum over the facets) For all $i \in \{0, 1, \dots, d - 1\}$,
   $$
   \begin{aligned}
   \sum_{j=1}^{l} h_i(F_j) &= (i + 1)\,h_{i+1}(P) \\
   &\quad + (d - i)\,h_i(P).
   \end{aligned}
   $$
2. (Entries of a face are not larger) If $F$ is a nonempty $k$-dimensional face of $P$, then $h_i(F) \le h_i(P)$ for all $i \in \{0, 1, \dots, k\}$.
3. (Bound for the next entry) For all $i \in \{0, 1, \dots, d - 1\}$,
   $$
   (i + 1)\,h_{i+1}(P) \le (l - d + i)\,h_i(P),
   $$
   where $l$ is the number of facets of $P$.
:::

## 직관

여러 동호회에 겹쳐 든 사람들을 동호회마다 따로 조사한다고 합시다. 조사 결과를 모두 더하면 한 사람이 여러 번 세어집니다. 한 사람이 어떤 답으로 몇 번 나오는지 알면 합을 사람 쪽에서 다시 계산할 수 있습니다. 여기서 사람은 꼭짓점이고 동호회는 패싯이며, 조사하는 것은 내려가는 모서리의 수입니다.

꼭짓점 $v$를 품는 패싯은 $v$의 모서리를 하나만 빼고 모두 품습니다. 빠진 모서리가 올라가는 것이면 패싯 안에서도 내려가는 모서리의 수가 그대로이고, 내려가는 것이면 하나 줄어듭니다. 그래서 패싯에서 $i$로 세어지는 꼭짓점은 $P$에서 $i$이거나 $i + 1$인 것뿐입니다. (1)의 오른쪽 두 항이 이것입니다.

(2)는 높이를 잘 고르면 바로 보입니다. $F$를 맨 아래에 놓으면 $F$의 꼭짓점에서 밖으로 나가는 모서리는 모두 올라갑니다. 그러면 $F$에서 센 수와 $P$에서 센 수가 꼭짓점마다 같고, $P$에는 $F$ 밖의 꼭짓점이 더 있을 뿐입니다. $h$-벡터가 높이를 재는 방향과 상관없다는 사실 덕분에 면마다 편한 방향을 골라 써도 됩니다.

## 증명

:::idea
(1)은 $\operatorname{down}_c(v, F) = i$인 쌍 $(v, F)$($F$는 $v$를 품는 패싯)를 두 가지로 센다. $c$ 하나로 모든 패싯의 $h$-벡터를 셀 수 있다. (2)는 $F$를 맨 아래에 놓는 $c$를 쓴다.
:::

:::hint
$v$를 품는 패싯은 $v$를 품는 모서리 가운데 몇 개를 빠뜨립니까? 빠뜨린 모서리가 다르면 패싯도 다릅니까?
:::

:::hint
(2)에서 $F$의 꼭짓점 $v$에 대하여 $\operatorname{down}_c(v, F)$와 $\operatorname{down}_c(v, P)$가 같아지는 $c$를 찾아봅시다.
:::

:::proof
$\operatorname{down}_c(v, F)$와 "가른다", "내려간다", "올라간다"는 [[linear-functions-separating-vertices|꼭짓점을 가르는 선형함수]]의 것이고, $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합이다. $\mathscr{E}_v(F)$는 단순 다포체와 단체 다포체의 것으로 $v$를 품고 $F$에 포함되는 $P$의 모서리 전체의 집합이다.

**(1)의 증명.** 꼭짓점을 가르는 선형함수의 (1)에 의해 $\operatorname{ext} P$를 가르는 $c$를 잡는다. $i \in \{0, \dots, d - 1\}$를 정하고, $F$가 $P$의 패싯이고 $v \in \operatorname{ext} F$이며 $\operatorname{down}_c(v, F) = i$인 순서쌍 $(v, F)$ 전체의 집합을 $W$라 하자. 패싯은 $(d - 1)$차원 면이므로 단순 다포체의 h-벡터의 (5)에 의해 패싯 $F_j$마다 $(v, F_j) \in W$인 $v$는 $h_i(F_j)$개이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $|W| = \sum_{j=1}^{l} h_i(F_j)$이다.

이번에는 $v \in \operatorname{ext} P$마다 센다. $v$는 단순 꼭짓점이므로 단순 다포체와 단체 다포체의 (2)의 (ii)에 의해, $v$를 품는 패싯 $F$마다 $\mathscr{E}_v(P)$의 모서리 가운데 $F$에 포함되지 않는 것이 정확히 하나 있다. 이것을 $E_F$라 하면 $F$를 $E_F$로 보내는 함수는 $v$를 품는 패싯 전체의 집합에서 $\mathscr{E}_v(P)$로의 전단사이다. $\mathscr{E}_v(F) = \mathscr{E}_v(P) - \{E_F\}$이므로 $E_F$가 $v$에서 올라가면 $\operatorname{down}_c(v, F) = \operatorname{down}_c(v, P)$이고, 내려가면 $\operatorname{down}_c(v, F) = \operatorname{down}_c(v, P) - 1$이다. $v$를 품는 모서리는 $d$개이므로 $(v, F) \in W$인 $F$의 수는 다음과 같다.

- $\operatorname{down}_c(v, P) = i$이면 $E_F$가 올라가는 $F$의 수이므로 $d - i$이다.
- $\operatorname{down}_c(v, P) = i + 1$이면 $E_F$가 내려가는 $F$의 수이므로 $i + 1$이다.
- 그 밖에는 $0$이다.

$\operatorname{down}_c(v, P) = i$인 꼭짓점은 $h_i(P)$개이고 $i + 1$인 꼭짓점은 $h_{i+1}(P)$개이므로, 섬유로 나누어 세기의 (2)에 의해 $|W| = (d - i)\,h_i(P) + (i + 1)\,h_{i+1}(P)$이다. 두 값을 견주면 (1)이다.

**(2)의 증명.** 꼭짓점을 가르는 선형함수의 (5)의 (ii)에 의해, $\operatorname{ext} P$를 가르고 모든 $v \in \operatorname{ext} F$에서 $\operatorname{down}_c(v, P) = \operatorname{down}_c(v, F)$인 $c$가 있다. $\operatorname{ext} F \subseteq \operatorname{ext} P$이므로 $\operatorname{down}_c(v, F) = i$인 $v \in \operatorname{ext} F$는 모두 $\operatorname{down}_c(v, P) = i$인 $P$의 꼭짓점이다. 앞의 것의 수는 단순 다포체의 h-벡터의 (5)에 의해 $h_i(F)$이고, 뒤의 것의 수는 그 항목의 (3)에 의해 $h_i(P)$이다.

**(3)의 증명.** $0 \le i \le d - 1$이면 (2)를 패싯마다 쓰고 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)로 더하면 $\sum_{j=1}^{l} h_i(F_j) \le l\,h_i(P)$이다. (1)을 넣으면 $(i + 1)\,h_{i+1}(P) \le l\,h_i(P) - (d - i)\,h_i(P)$이고, 이것이 (3)이다.
:::

## 예시와 반례

:::example[정육면체의 여섯 면]
정육면체의 $h$-벡터는 $(1, 3, 3, 1)$이고 패싯은 $h$-벡터가 $(1, 2, 1)$인 사각형 여섯 개입니다. (1)의 왼쪽은 $i = 0, 1, 2$에서 차례로 $6$, $12$, $6$이고, 오른쪽은 $1 \cdot 3 + 3 \cdot 1 = 6$, $2 \cdot 3 + 2 \cdot 3 = 12$, $3 \cdot 1 + 1 \cdot 3 = 6$입니다. (3)은 $i = 0$에서 $3 \le 3$으로 등호이고, $i = 1$에서 $2 \cdot 3 \le (6 - 3 + 1) \cdot 3 = 12$, $i = 2$에서 $3 \cdot 1 \le (6 - 3 + 2) \cdot 3 = 15$입니다.
:::

:::counterexample[단순 다포체가 아닌 사각뿔]
$P$를 $[0, 1]^2 \times \{0\}$과 $(0, 0, 1)$의 볼록 껍질이라 하고 $c = (1, 2, 4)$로 내려가는 모서리를 셉니다. 밑면의 꼭짓점에서는 $0$, $1$, $1$, $2$개이고 꼭대기에서는 $4$개입니다. 내려가는 모서리가 $i$개인 꼭짓점의 수를 $h_i^c$로 쓰면 $h_2^c = 1$, $h_3^c = 0$입니다. 패싯은 사각형 하나와 삼각형 넷이고 패싯마다 $h_2 = 1$이므로 $i = 2$일 때 (1)의 왼쪽은 $5$입니다. 오른쪽에 $h_i^c$를 넣으면 $3 \cdot 0 + 1 \cdot 1 = 1$입니다. 꼭대기를 품는 패싯은 모서리 넷 가운데 둘을 빠뜨리므로 증명의 세는 방법이 맞지 않습니다.
:::

## 확인 질문

:::check[패싯의 모서리의 수를 모두 더하기]
$P$가 $3$차원 단순 다포체이고 패싯이 $7$개입니다. $h(P) = (1, 4, 4, 1)$입니다. 패싯마다 변의 수를 세어 모두 더하면 얼마입니까?

---

$30$입니다. 변이 $q$개인 볼록다각형은 $h_1 = q - 2$입니다. (1)에 $i = 1$을 넣으면 $h_1$의 합은 $2 \cdot 4 + 2 \cdot 4 = 16$이고, 패싯이 $7$개이므로 변의 수의 합은 $16 + 2 \cdot 7 = 30$입니다. 모서리 $15$개가 두 번씩 세어진 것과 맞습니다.
:::

:::check[4차원에서 패싯끼리 만나는 횟수]
$P$가 $4$차원 단순 다포체이고 $h(P) = (1, 4, 10, 4, 1)$입니다. 패싯 $F$마다 $F$의 $2$차원 면의 수를 세어 모두 더하면 얼마입니까?

---

$56$입니다. 패싯의 수는 $h_3(P) + 4 = 8$입니다. $F$는 $3$차원 단순 다포체이므로 $F$의 $2$차원 면의 수는 $h_1(F) + 3$입니다. [[dehn-sommerville-relations|덴–서머빌 관계]]의 (4)가 이것입니다. (1)에 $i = 1$을 넣으면 $h_1$의 합은 $2 \cdot 10 + 3 \cdot 4 = 32$이므로 답은 $32 + 3 \cdot 8 = 56$입니다.
:::
