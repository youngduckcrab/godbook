---
title: 레프셰츠 정리의 예
title_en: Examples of the Lefschetz Theorem
aliases: [비순환인 복합체의 고정점 정리, 나무의 고정점 정리, fixed points on acyclic complexes]
kind: corollary
proof: full
field: algebraic-topology
msc: ["55M20", "54H25", "05C05"]
level: undergrad
summary: 레프셰츠 고정점 정리를 구체적인 복합체에 쓴다. 어떤 체 계수로 비순환인 복합체의 실현에서 자신으로 가는 연속함수는 모두 고정점을 가지며, 사영평면 모양 복합체와 나무가 그 예이다. 오일러 지표가 0이 아니면 항등함수와 호모토픽한 함수가 모두 고정점을 갖는다. 레프셰츠 수가 0일 때는 고정점이 있을 수도 없을 수도 있다는 것과, 체를 바꾸면 수가 0이 될 수 있다는 것도 본다.
requires: [abstract-simplicial-complex, simplicial-complex-examples, simplicial-map, augmentation-and-reduced-homology, euler-characteristic-of-a-complex, seven-vertex-torus-complex, six-vertex-projective-plane-complex, klein-bottle-complex, complex-with-prescribed-first-homology, geometric-realization, realization-of-a-simplicial-map, lefschetz-number, lefschetz-fixed-point-theorem, homotopy-of-maps, contractible-space, retraction, tree, field, integers-modulo-n, field-coefficients-detect-torsion, continuous-map, composition-of-continuous-maps, topological-invariance-of-homology, realization-of-a-simplex-is-contractible, homology-distinguishes-realizations, homology-of-a-graph, chain-map-of-a-simplicial-map]
sources:
  - ref: bjorner-brouwer
    loc: "4.1 Lefschetz' theorem, Theorem 4.2, p.40; 4.2 The theorems of Smith and Oliver, Example 4.3, pp.40–41; Theorem 4.6, p.42; 4절 끝의 Exercises 1, p.42"
    checked: original
    note: "(1)의 (i)은 Theorem 4.2 의 둘째 문장이다. 출처는 어떤 소수 p 에서 Z_p 계수로 비순환인 경우로 적고, 이 항목은 아무 체로 적었다. 출처의 비순환은 Z_p 계수 축약 호몰로지가 사라진다는 뜻이다. 출처는 이어서 ∆ 가 공을 삼각분할할 때가 브라우어 고정점 정리라고 적는다((1)의 (iii)). (3)은 Exercises 1 과 같다. 그 연습문제는 직접 증명하라고 한 뒤 레프셰츠 정리에서 어떻게 나오는지 묻고, 풀이는 적지 않는다. 확인 질문 '꽉 찬 삼각형을 돌리면'은 삼각형의 꼭짓점을 차례로 옮기는 Example 4.3 의 작용과 같은 함수이고, 출처도 고정점이 삼각형의 중심뿐이라고 적는다. 출처의 Theorem 4.6 은 (1)의 (i)을 ℚ 계수로 비순환인 복합체에 작용하는 순환군의 생성원에 써서, 군 전체가 고정하는 점이 있다는 것을 얻는다."
  - ref: abdullahi-kumam-staecker-digital-lefschetz
    loc: "3. Simplicial Lefschetz Number, Example 28, p.8, Example 29, p.9; Theorem 35, Theorem 36, p.10"
    checked: original
    note: "출처는 디지털 상을 180° 돌리는 함수의 레프셰츠 수를 자신으로 가는 단체의 부호를 세어 구한다. (5)의 (ii)와 확인 질문 '원환면 모양 복합체의 꼭짓점을 한 칸씩 옮기면'에서 자신으로 가는 단체가 없으면 수가 0 이라는 셈은 Example 29 와 같은 방법이다. Theorem 35 는 항등함수와 'strong homotopic' 이고 오일러 지표가 0 이 아닌 경우를, Theorem 36 은 'strongly contractible' 인 디지털 상을 다룬다. 각각 (4)의 앞 문장, (1)의 (iii)과 같은 꼴이고, 결론은 고정점이 있거나 적어도 둘의 근사 고정점이 있다는 것이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
단체 복합체, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 꽉 찬 단체, 단체의 둘레, 그래프의 복합체 $K(G)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이며, 단체 사상은 [[simplicial-map|단체 사상]]의 것이다. 비순환은 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 것, 오일러 지표는 [[euler-characteristic-of-a-complex|오일러 지표]]의 것이다. $T$는 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 것, $P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 것, $N$은 [[klein-bottle-complex|클라인 병 모양 복합체]]의 것이고, $k \ge 2$인 정수 $k$에서 $\Xi_k$는 [[complex-with-prescribed-first-homology|1번째 호몰로지가 R/kR인 복합체]]의 것이다. 실현 $X_K$와 $e_{K,v}$는 [[geometric-realization|기하적 실현]]의 것, 단체 사상의 실현 $X_f$는 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 것이다. 레프셰츠 수는 [[lefschetz-number|레프셰츠 수]]의 것, 고정점은 [[lefschetz-fixed-point-theorem|레프셰츠 고정점 정리]]의 것이다. 호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것, 축약가능은 [[contractible-space|축약가능한 공간]]의 것, 수축은 [[retraction|수축사상]]의 것이다. 나무는 [[tree|나무와 숲]]의 것이고, $F$는 [[field|체]]이며, [[integers-modulo-n|법 2의 정수]] $\mathbb{Z}_2$는 [[field-coefficients-detect-torsion|계수에 따라 달라지는 호몰로지]]의 (2)에 의해 체이다. $K$는 단체 복합체이다.

1. (비순환인 복합체)
   - (i) 어떤 체 $F$에서 $K$가 $F$ 계수로 비순환이면, 모든 [[continuous-map|연속함수]] $X_K \to X_K$는 고정점을 갖는다.
   - (ii) (i)의 $K$에 대하여 $A$가 $X_K$의 수축이면, 모든 연속함수 $A \to A$는 고정점을 갖는다.
   - (iii) $X_K$가 축약가능하면 모든 연속함수 $X_K \to X_K$는 고정점을 갖는다. 특히 $K$가 꽉 찬 단체이면 그렇다.
2. (축약가능하지 않은 예) 모든 연속함수 $X_P \to X_P$와, $k \ge 2$인 모든 정수 $k$에서 모든 연속함수 $X_{\Xi_k} \to X_{\Xi_k}$는 고정점을 갖는다. 그러나 $X_P$와 $X_{\Xi_k}$는 축약가능하지 않다.
3. (나무) $G = (V, E)$가 $V \subseteq \mathbb{Z}$인 나무이면, 모든 연속함수 $X_{K(G)} \to X_{K(G)}$는 고정점을 갖는다.
4. (오일러 지표) $K$의 오일러 지표가 $0$이 아니면, $X_K$의 항등함수와 호모토픽한 모든 연속함수 $X_K \to X_K$는 고정점을 갖는다. 한편 $T$, $N$과 원소가 $3$개인 집합 위의 단체의 둘레는 오일러 지표가 $0$이고, 그 실현의 항등함수의 레프셰츠 수는 모든 체에서 $0$이다.
5. (레프셰츠 수가 $0$인 두 함수) $L$을 $\{1, 2, 3\}$ 위의 단체의 둘레라 하자.
   - (i) $X_L$의 항등함수는 모든 체에서 레프셰츠 수가 $0$이고, $X_L$의 모든 점이 고정점이다.
   - (ii) $1$을 $2$로, $2$를 $3$으로, $3$을 $1$로 보내는 단체 사상 $f : L \to L$의 실현 $X_f$는 모든 체에서 레프셰츠 수가 $0$이고, 고정점이 없다.
6. (체를 바꾸기) $S$를 원소가 $4$개인 $\mathbb{Z}$의 부분집합 위의 단체의 둘레라 하자. $X_S$의 항등함수의 레프셰츠 수는 $\mathbb{R}$ 계수에서 $2$이고 $\mathbb{Z}_2$ 계수에서 $0$이다.
:::

:::english
Let $K$ be a (finite) simplicial complex and $F$ a field. The complexes $T$, $P$, $N$, $\Xi_k$ are the seven-vertex torus complex, the six-vertex projective plane complex, the Klein bottle complex, and the complex with first homology $R/kR$.

1. (i) If $K$ is acyclic over some field $F$, every continuous map $X_K \to X_K$ has a fixed point. (ii) For $K$ as in (i), if $A$ is a retract of $X_K$, every continuous map $A \to A$ has a fixed point. (iii) If $X_K$ is contractible, for example if $K$ is a full simplex, every continuous map $X_K \to X_K$ has a fixed point.
2. Every continuous map $X_P \to X_P$ has a fixed point, and so does every continuous map $X_{\Xi_k} \to X_{\Xi_k}$ for every integer $k \ge 2$. But $X_P$ and $X_{\Xi_k}$ are not contractible.
3. If $G = (V, E)$ is a tree with $V \subseteq \mathbb{Z}$, every continuous map $X_{K(G)} \to X_{K(G)}$ has a fixed point.
4. If the Euler characteristic of $K$ is not $0$, every continuous map $X_K \to X_K$ homotopic to the identity has a fixed point. The complexes $T$, $N$ and the boundary of a simplex on a set of $3$ elements have Euler characteristic $0$, and the identity of their realizations has Lefschetz number $0$ over every field.
5. Let $L$ be the boundary of the simplex on $\{1, 2, 3\}$. (i) The identity of $X_L$ has Lefschetz number $0$ over every field, and every point is fixed. (ii) The realization $X_f$ of the simplicial map $f : L \to L$ sending $1$, $2$, $3$ to $2$, $3$, $1$ respectively has Lefschetz number $0$ over every field and has no fixed point.
6. Let $S$ be the boundary of the simplex on a set of $4$ integers. The identity of $X_S$ has Lefschetz number $2$ over $\mathbb{R}$ and $0$ over $\mathbb{Z}_2$.
:::

## 직관

레프셰츠 고정점 정리를 쓰려면 함수마다 레프셰츠 수를 알아야 합니다. 비순환인 복합체에서는 그럴 필요가 없습니다. $0$번째 호몰로지의 대각합 $1$만 남으므로 어떤 연속함수를 잡아도 수가 $1$입니다. 그래서 (1)은 함수를 묻지 않고 공간만 보고 말합니다.

(2)는 체를 고를 수 있다는 것의 값을 보여 줍니다. $X_P$의 $1$번째 호몰로지는 정수 계수에서 영가군이 아니지만, 모든 원소가 두 배 하면 $0$이 되므로 실수 계수에서는 보이지 않습니다. 고정점을 찾는 데에는 비순환인 체가 하나만 있으면 됩니다.

(4)는 함수를 항등함수에서 조금씩 바꾸는 경우입니다. 오일러 지표가 $0$이 아니면 어떤 호모토피로도 모든 점을 자기 자리에서 떼어 놓을 수 없습니다. 오일러 지표가 $0$이면 이 정리는 아무 말도 하지 않습니다. (5)의 두 함수는 레프셰츠 수가 같은데 하나는 모든 점을 그대로 두고 하나는 모든 점을 옮깁니다.

## 증명

:::idea
(1)은 비순환인 복합체에서 레프셰츠 수가 $1$이라는 것이고, (2)와 (3)은 그 경우이다. (4)–(6)에서는 항등함수의 레프셰츠 수가 오일러 지표에서 나온다는 것과 단체의 개수를 쓴다. (5)의 (ii)는 자신으로 가는 단체가 없다는 것으로 두 결론을 모두 얻는다.
:::

:::hint
비순환인 복합체에서 연속함수의 레프셰츠 수는 얼마입니까? 수축 $A$에서는 $A \to A$를 $X_K \to X_K$로 넓혀 보십시오.
:::

:::hint
(5)의 (ii)에서 $X_f(x) = x$이면 $x$의 운반 단체 $\sigma$는 $f(\sigma) = \sigma$를 만족합니다. 그런 $\sigma$가 $L$에 있습니까?
:::

:::proof
**(1)의 증명.** (i) 레프셰츠 수의 (7)에 의해 모든 연속함수 $X_K \to X_K$의 $F$ 계수 레프셰츠 수는 $1$이고, 체에서 $1 \ne 0$이다. 레프셰츠 고정점 정리의 (2)를 쓴다.

(ii) $h : A \to A$가 연속이고 $r : X_K \to A$가 수축사상, $j : A \to X_K$가 포함함수이면, $j \circ h \circ r : X_K \to X_K$는 연속이므로([[composition-of-continuous-maps|연속함수의 합성]]) (i)에 의해 고정점을 갖는다. 레프셰츠 고정점 정리의 (4)에 의해 그것은 $h$의 고정점이다.

(iii) [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]의 (5)에 의해 $K$는 $\mathbb{R}$ 계수로 비순환이므로 (i)을 쓴다. 꽉 찬 단체의 실현은 [[realization-of-a-simplex-is-contractible|볼록집합과 단체의 실현은 축약가능하다]]의 (4)의 (iii)에 의해 축약가능하다.

**(2)의 증명.** $\mathbb{R}$에서 $2 \ne 0$이고 $k \ne 0$이다. [[homology-distinguishes-realizations|호몰로지로 실현 구별하기]]의 (4)에 의해 $P$와 $\Xi_k$는 $\mathbb{R}$ 계수로 비순환이고 $X_P$와 $X_{\Xi_k}$는 축약가능하지 않다. 앞의 것에 (1)의 (i)을 쓴다.

**(3)의 증명.** [[homology-of-a-graph|그래프의 호몰로지]]의 (5)에 의해 $K(G)$는 $\mathbb{R}$ 계수로 비순환이다. (1)의 (i)을 쓴다.

**(4)의 증명.** $K$의 오일러 지표를 $a$라 하자. 레프셰츠 수의 (3)의 (i)에 의해 $X_K$의 항등함수의 $F$ 계수 레프셰츠 수는 $a \cdot 1$이고, $\mathbb{R}$ 계수에서는 실수 $a$이다. $a \ne 0$이면 레프셰츠 고정점 정리의 (2)를 항등함수와 $\mathbb{R}$에 쓴다.

[[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 (1)의 (i)에 의해 $T$의 오일러 지표는 $7 - 21 + 14 = 0$이고, [[klein-bottle-complex|클라인 병 모양 복합체]]의 (1)의 (i)에 의해 $N$의 오일러 지표는 $9 - 27 + 18 = 0$이다. 원소가 $3$개인 집합 위의 단체의 둘레는 단체 복합체의 예의 (2)에 의해 꼭짓점이 $3$개, 변이 $3$개이고 다른 단체가 없으므로 오일러 지표가 $3 - 3 = 0$이다. $a = 0$이면 모든 체에서 $a \cdot 1 = 0$이다.

**(5)의 증명.** (i) 레프셰츠 수는 (4)이고, 항등함수에서는 모든 점이 고정점이다.

(ii) $f$는 $\{1, 2, 3\}$ 위의 전단사이므로 원소가 $1$개나 $2$개인 부분집합을 원소의 개수가 같은 부분집합으로 보낸다. 따라서 $f$는 $L$에서 $L$로의 단체 사상이다. $\sigma \subseteq \{1, 2, 3\}$이 공집합이 아니고 $f(\sigma) = \sigma$라 하자. $\sigma$가 $1$, $2$, $3$ 가운데 하나를 품으면 $f$로 보낸 것과 다시 보낸 것도 품으므로 $\sigma = \{1, 2, 3\}$이고, 이것은 $L$의 단체가 아니다. 그러므로 $f(\sigma) = \sigma$인 $\sigma \in L$은 없다.

[[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (3)에 의해 $\sigma \in L^{(p)}$에서 $(f_\#)_p(e_\sigma)$는 $e_{f(\sigma)}$이거나 $-e_{f(\sigma)}$이고, $f(\sigma) \ne \sigma$이므로 $\sigma$에서의 값은 $0$이다. 레프셰츠 수의 (5)의 (ii)에 의해 $X_f$의 레프셰츠 수는 $0$이다. $X_f(x) = x$인 $x \in X_L$이 있으면, 단체 사상의 실현의 (2)의 (i)에 의해 $\sigma = \operatorname{car}_L(x) \in L$이 $f(\sigma) = \sigma$를 만족하므로 모순이다. 따라서 $X_f$에는 고정점이 없다.

**(6)의 증명.** 단체 복합체의 예의 (2)와 (1)에 의해 $S$의 $0$-단체, $1$-단체, $2$-단체는 $4$개, $6$개, $4$개이고 다른 단체는 없다. 따라서 $S$의 오일러 지표는 $4 - 6 + 4 = 2$이다. 레프셰츠 수의 (3)의 (i)에 의해 항등함수의 레프셰츠 수는 $2 \cdot 1$이고, 이것은 $\mathbb{R}$에서 $2$, $\mathbb{Z}_2$에서 $0$이다.
:::

## 예시와 반례

:::example[사영평면 모양 복합체를 돌리는 함수]
$P$의 꼭짓점 $0, 1, 2$를 차례로 $1, 2, 0$으로, $3, 4, 5$를 차례로 $4, 5, 3$으로 보내는 함수 $f$를 봅시다. $f$는 $P$의 삼각형 $\{0, 1, 2\}$를 자신으로 보냅니다. 나머지 아홉 삼각형을
$$
\begin{aligned}
&\{0,1,4\},\ \{1,2,5\},\ \{0,2,3\}; \\
&\{0,3,5\},\ \{1,3,4\},\ \{2,4,5\}; \\
&\{0,4,5\},\ \{1,3,5\},\ \{2,3,4\}
\end{aligned}
$$
로 적으면, 각 줄에서 첫째 것은 둘째 것으로, 둘째 것은 셋째 것으로, 셋째 것은 첫째 것으로 갑니다. 그러므로 $f$는 $P$에서 $P$로의 단체 사상입니다. 자신으로 가는 꼭짓점은 없지만 (2)에 의해 $X_f$는 고정점을 갖습니다. 고정점을 찾아봅시다. $X_f(x) = x$이면 $\sigma = \operatorname{car}_P(x)$는 $f(\sigma) = \sigma$이므로 $\{0, 1, 2\}$, $\{3, 4, 5\}$, 꼭짓점 전체 가운데 하나이고, 이 가운데 $P$의 단체는 $\{0, 1, 2\}$뿐입니다. $X_f(x) = x$이면 $0$, $1$, $2$의 자리의 좌표가 모두 같으므로 고정점은
$$
\tfrac{1}{3}(e_{P,0} + e_{P,1} + e_{P,2})
$$
하나입니다. 레프셰츠 수도 이것과 맞습니다. 자신으로 가는 단체는 $\{0, 1, 2\}$ 하나이고 $(f_\#)_2(e_{\{0,1,2\}}) = [1, 2, 0] = e_{\{0,1,2\}}$이므로 수는 $0 - 0 + 1 = 1$입니다.
:::

:::counterexample[연결이 아닌 복합체에서 두 점을 맞바꾸기]
$K = \{\{1\}, \{2\}\}$이고 $f$가 $1$과 $2$를 맞바꾼다고 합시다. $p \ne 0$이면 $H_p(K; F)$는 모든 체 $F$에서 영공간입니다. 그러나 $X_f$는 두 점 $e_{K,1}$과 $e_{K,2}$를 맞바꾸므로 고정점이 없습니다. $K$는 연결된 복합체가 아니어서 비순환이 아니고, 자신으로 가는 단체가 없으므로 레프셰츠 수는 $0$입니다. $1$번째 이상의 호몰로지가 모두 사라진다는 것만으로는 (1)의 결론이 나오지 않습니다.
:::

## 확인 질문

:::check[원환면 모양 복합체의 꼭짓점을 한 칸씩 옮기면]
$T$의 꼭짓점 $0, 1, \dots, 6$에서 $f(i) = i + 1$($0 \le i \le 5$), $f(6) = 0$인 $f$는 $T$에서 $T$로의 단체 사상입니다. $X_f$에 고정점이 있습니까? 이것은 $X_T$에 대하여 무엇을 말해 줍니까?

---

없습니다. 공집합이 아닌 $\sigma$가 $f(\sigma) = \sigma$이면 $\sigma$는 꼭짓점 일곱 개 전체이고, 이것은 $T$의 단체가 아닙니다. 고정점이 있다면 그 운반 단체가 이런 $\sigma$여야 하므로 고정점은 없습니다. 따라서 모든 연속함수 $X_T \to X_T$가 고정점을 갖는다는 말은 거짓이고, (1)의 (i)에 의해 $T$는 어떤 체 계수로도 비순환이 아닙니다.
:::

:::check[꽉 찬 삼각형을 돌리면]
$\{1, 2, 3\}$ 위의 꽉 찬 단체에서 $1$을 $2$로, $2$를 $3$으로, $3$을 $1$로 보내는 단체 사상의 실현은 고정점을 몇 개 갖습니까? (5)의 (ii)와 무엇이 다릅니까?

---

하나입니다. (1)의 (iii)에 의해 적어도 하나 있고, 고정점에서는 세 좌표가 같아야 하므로 $\tfrac{1}{3}(e_{K,1} + e_{K,2} + e_{K,3})$뿐입니다. (5)의 (ii)의 둘레에는 이 점이 없습니다. 안쪽을 채우면 자신으로 가는 단체 $\{1, 2, 3\}$이 생기고, 레프셰츠 수가 $0$에서 $1$로 바뀝니다.
:::

:::check[오일러 지표가 0이 아닌데 고정점이 없는 함수]
(4)에 따르면 오일러 지표가 $0$이 아닌 $K$에서는 모든 연속함수 $X_K \to X_K$가 고정점을 갖습니까?

---

그렇지 않습니다. (4)는 항등함수와 호모토픽한 함수만 말합니다. 위의 반례 '연결이 아닌 복합체에서 두 점을 맞바꾸기'의 $K$는 오일러 지표가 $2$이지만 $X_f$에는 고정점이 없습니다. (4)에 의해 이 $X_f$는 항등함수와 호모토픽하지 않습니다.
:::
