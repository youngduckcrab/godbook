---
title: 그물과 그 이진 부호
title_en: Nets and Their Binary Codes
aliases: [그물, 평행한 직선의 묶음, 짝수 직선 집합, 그물의 부호, net, parallel class, binary code of a net, even set of lines]
kind: definition
field: combinatorics
msc: ["05B15", "05B25", "94B05"]
level: undergrad
summary: 점 n²개와, 직선 n개씩으로 된 평행한 직선의 묶음 g개로 이루어진 그물을 정의한다. 이것은 서로 직교하는 라틴 방진 g − 2개와 같은 것이다. n이 짝수이면 직선들이 생성하는 이진 부호의 차원이 작고, 그래서 점마다 짝수 번 지나는 직선의 집합이 많다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, disjoint-union-count, sum-over-a-finite-set, prime-number, even-and-odd, integers-modulo-n, finite-integral-domain-is-a-field, sum-over-a-finite-set-in-an-abelian-group, matrix-over-a-ring, matrix-product-over-a-ring, span-and-independence-over-a-field, dimension-over-a-field, linear-code, standard-bilinear-form-on-fn, basis-over-a-field, dual-code, prime-power-divisors, latin-square, orthogonal-latin-squares]
proof: full
sources:
  - ref: ward-thirty-six-officers
    loc: "Introduction p.1 의 마지막 문단과 p.2 의 첫 문단; Step One, Lemma 1 과 증명 p.2; 식 (1)과 그 뒤의 문단 p.3"
    checked: original
    note: "그물의 정의와, 서른여섯 장교 문제의 답이 (6, 4)-그물과 같다는 것이 p.1–2 에 있다. 출처의 정의는 직선이 점을 n 개씩 갖는다고 두고, 이 항목은 그것을 (1)에서 이끌어 낸다. Lemma 1 은 (6, 4)-그물의 이진 부호의 차원이 20 이하라는 것으로 (3)에서 n = 6, g = 4 인 경우이다. 출처는 묶음마다 하나씩 고른 네 직선의 그람 행렬이 가역이라는 것을 쓰고, 이 항목은 생성하는 원소의 개수만 쓴다. p.3 의 식 (1)은 두 묶음의 직선을 모두 더하면 0 이라는 것으로 확인 질문 '묶음 두 개의 직선을 모두 모은 집합은 왜 짝수 직선 집합일까요?'의 내용이고, 이 관계들뿐이면 차원이 21 이상이어야 한다고 적는다. (4)의 개수는 이 비교를 짝수 직선 집합의 개수로 적은 것이다."
  - ref: nunez-ponasso-maximal-determinant-matrices
    loc: "부록 A, Definition A.0.3, Proposition A.0.2 와 증명 pp.A-4–A-5; Theorem A.0.1 과 증명 pp.A-7–A-8"
    checked: original
    note: "묶음이 r 개(r ≥ 3)인 위수 n 인 그물을, 다른 묶음의 두 직선이 한 점에서 만나고 점마다 묶음마다 직선이 하나이며 점이 n 개인 직선이 있다는 공리로 정한다. 직선마다 점이 n 개이고 묶음마다 직선이 n 개이며 점이 n² 개라는 것을 증명한다. (1)이다. Theorem A.0.1 은 이런 그물이 있는 것이 서로 직교하는 라틴 방진 r − 2 개가 있는 것과 같다는 것으로 (2)이고, 점과 직선의 0, 1 행렬을 순열행렬로 나누어 증명한다."
  - ref: potapov-perfect-combinatorial-structures
    loc: "17.4절, Proposition 17.8 의 증명 pp.181–182"
    checked: original
    note: "부호의 원소를 점으로, 한 좌표의 값을 정한 부분집합을 직선으로 삼는다. 묶음이 n + 1 개인 경우이고, (2)의 (ii)의 방법이 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
직교 배열과 그 좌표, 기호의 집합, 서로 직교하는 라틴 방진은 [[orthogonal-latin-squares|직교하는 라틴 방진과 직교 배열]]의 것이다.

**그물.** $n \ge 2$, $g \ge 2$가 정수이고 $P$가 원소를 $n^2$개 갖는 집합이라 하자. $1 \le i \le g$마다 $\Pi_i$가 $P$의 부분집합을 원소로 하는 집합이라 하자. $P$와 $\Pi_1, \dots, \Pi_g$가 **$(n, g)$-그물**(net)인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) $1 \le i \le g$마다 $\Pi_i$는 원소를 $n$개 갖고, $P$의 원소마다 그것이 속하는 $\Pi_i$의 원소가 정확히 하나이다.
- (ii) $1 \le i, j \le g$, $i \ne j$이고 $\lambda \in \Pi_i$, $\mu \in \Pi_j$이면 $\lambda \cap \mu$는 원소를 정확히 하나 갖는다.

$P$의 원소를 **점**, $\Pi_1, \dots, \Pi_g$의 원소를 **직선**, $\Pi_i$를 $i$번째 **평행한 직선의 묶음**(parallel class)이라 한다. $p \in \lambda$이면 $\lambda$가 $p$를 **지난다**고 한다. 직선 전체의 집합을 $\mathcal{L} = \Pi_1 \cup \dots \cup \Pi_g$로 쓴다.

**짝수 직선 집합.** $\Lambda \subseteq \mathcal{L}$이 **짝수 직선 집합**인 것은 정확히 모든 점 $p \in P$에 대하여 $p$를 지나는 $\Lambda$의 직선의 개수가 짝수일 때이다. 이 이름은 이 사이트의 것이다.

$P$와 $\Pi_1, \dots, \Pi_g$가 $(n, g)$-그물이라 하자. 다음이 성립한다.

1. (직선의 개수) 직선마다 점을 $n$개 갖는다. $i \ne j$이면 $\Pi_i \cap \Pi_j = \emptyset$이다. 따라서 직선마다 그것이 속하는 묶음은 하나이고 $|\mathcal{L}| = gn$이다.
2. (직교 배열과 그물)
   - (i) 점 $p$에 $(\lambda_1, \dots, \lambda_g)$를 대응시키자. 여기서 $\lambda_i$는 $p$를 지나는 $\Pi_i$의 직선이다. 이 열 전체의 집합은 기호의 집합이 $\Pi_1, \dots, \Pi_g$이고 위수가 $n$인 직교 배열이다.
   - (ii) 거꾸로 $\mathcal{A}$가 기호의 집합이 $X_1, \dots, X_g$이고 위수가 $n$인 직교 배열이면, $P = \mathcal{A}$와
     $$
     \begin{aligned}
     \Pi_i = \bigl\{\{&(a_1, \dots, a_g) \in \mathcal{A} : \\
     &a_i = c\} : c \in X_i\bigr\}
     \end{aligned}
     $$
     는 $(n, g)$-그물이다. 따라서 $(n, g)$-그물이 있는 것은 정확히 위수 $n$인 서로 직교하는 라틴 방진 $g - 2$개가 있을 때이다.
3. (이진 부호) $n$이 짝수라 하자. $N = n^2$이고 $P$의 점을 $p_1, \dots, p_N$으로 늘어놓자. 직선 $\lambda$에 대하여 $v_\lambda \in \mathbb{Z}_2^N$을, $p_k \in \lambda$이면 $k$번째 좌표가 $[1]$이고 아니면 $[0]$인 것이라 하자. 모든 직선 $\lambda$의 $v_\lambda$가 생성하는 [[linear-code|이진 선형 부호]]를 $C$라 하면
   $$2 \dim C \le n^2 + g$$
   이다.
4. (짝수 직선 집합의 개수) $n$이 짝수이면 짝수 직선 집합은 정확히 $2^{gn - \dim C}$개 있다. 특히 $(6, 4)$-그물에는 짝수 직선 집합이 $16$개 이상 있다.
:::

:::english
Orthogonal arrays, their coordinates and symbol sets, and mutually orthogonal Latin squares are as in the entry on orthogonal Latin squares and orthogonal arrays.

**Nets.** Let $n \ge 2$ and $g \ge 2$ be integers and let $P$ be a set with $n^2$ elements. For each $1 \le i \le g$ let $\Pi_i$ be a set whose elements are subsets of $P$. Then $P$ with $\Pi_1, \dots, \Pi_g$ is an **$(n, g)$-net** if and only if the following two conditions hold.

- (i) For each $1 \le i \le g$, $\Pi_i$ has $n$ elements, and each element of $P$ belongs to exactly one element of $\Pi_i$.
- (ii) If $1 \le i, j \le g$, $i \ne j$, $\lambda \in \Pi_i$ and $\mu \in \Pi_j$, then $\lambda \cap \mu$ has exactly one element.

The elements of $P$ are **points**, the elements of $\Pi_1, \dots, \Pi_g$ are **lines**, and $\Pi_i$ is the $i$-th **parallel class**. If $p \in \lambda$ we say that $\lambda$ passes through $p$. We write $\mathcal{L} = \Pi_1 \cup \dots \cup \Pi_g$ for the set of all lines.

**Even sets of lines.** A set $\Lambda \subseteq \mathcal{L}$ is an **even set of lines** if and only if for every point $p \in P$ the number of lines of $\Lambda$ through $p$ is even. The Korean name is local to this site.

Let $P$ with $\Pi_1, \dots, \Pi_g$ be an $(n, g)$-net.

1. (Number of lines) Every line has $n$ points. If $i \ne j$, then $\Pi_i \cap \Pi_j = \emptyset$. Hence each line belongs to one class, and $|\mathcal{L}| = gn$.
2. (Orthogonal arrays and nets)
   - (i) To a point $p$ assign $(\lambda_1, \dots, \lambda_g)$, where $\lambda_i$ is the line of $\Pi_i$ through $p$. The set of all these sequences is an orthogonal array of order $n$ with symbol sets $\Pi_1, \dots, \Pi_g$.
   - (ii) Conversely, if $\mathcal{A}$ is an orthogonal array of order $n$ with symbol sets $X_1, \dots, X_g$, then $P = \mathcal{A}$ with
     $$
     \begin{aligned}
     \Pi_i = \bigl\{\{&(a_1, \dots, a_g) \in \mathcal{A} : \\
     &a_i = c\} : c \in X_i\bigr\}
     \end{aligned}
     $$
     is an $(n, g)$-net. Hence an $(n, g)$-net exists if and only if there are $g - 2$ mutually orthogonal Latin squares of order $n$.
3. (Binary code) Let $n$ be even. Let $N = n^2$ and list the points of $P$ as $p_1, \dots, p_N$. For a line $\lambda$ let $v_\lambda \in \mathbb{Z}_2^N$ have $k$-th coordinate $[1]$ if $p_k \in \lambda$ and $[0]$ otherwise. If $C$ is the binary linear code spanned by the $v_\lambda$ of all lines $\lambda$, then
   $$2 \dim C \le n^2 + g.$$
4. (Number of even sets) If $n$ is even, there are exactly $2^{gn - \dim C}$ even sets of lines. In particular, a $(6, 4)$-net has at least $16$ even sets of lines.
:::

## 직관

모눈종이의 가로줄과 세로줄을 떠올려 봅시다. 가로줄끼리는 만나지 않고, 가로줄과 세로줄은 꼭 한 점에서 만납니다. 라틴 방진을 하나 그려 넣으면 같은 기호가 적힌 칸들이 또 하나의 "직선"이 됩니다. 기호마다 하나씩 생기는 이 직선들도 서로 만나지 않고, 가로줄이나 세로줄과는 꼭 한 칸에서 만납니다. 직교하는 방진을 더할 때마다 이런 묶음이 하나씩 늘어납니다. 그물은 표를 이렇게 기하로 바꾸어 읽은 것입니다.

직선을 $0$과 $1$의 줄로 적으면 계산을 할 수 있습니다. 직선이 지나는 점에 $1$을, 나머지에 $0$을 적고 $1 + 1 = 0$으로 더합니다. $n$이 짝수이면 나란한 두 직선의 합은 어느 직선과도 짝수 개의 점에서 만납니다. 그래서 직선들이 생성하는 부호 안에 그 부호 전체와 직교하는 큰 부분이 들어 있고, 그런 부호는 차원이 전체의 절반을 크게 넘지 못합니다.

직선은 $gn$개나 되는데 차원이 작으면, 직선들 사이에 합이 $0$이 되는 관계가 많아야 합니다. 합이 $0$이라는 것은 모든 점을 짝수 번 지난다는 것입니다. 이 관계를 헤아리는 것이 (4)입니다.

## 증명

:::idea
나란한 두 직선의 합들이 생성하는 부호 $H$는 $C$와 직교한다. $C$는 $H$에 직선 $g$개를 더하면 생성되므로 $\dim C - g \le \dim H \le N - \dim C$이다.
:::

:::hint
$x \cdot y$에서 $x = v_\lambda + v_{\lambda'}$이고 $y = v_\mu$일 때, $\mu$가 $\lambda$와 같은 묶음에 있는지에 따라 나누어 계산하라.
:::

:::proof
**(1)의 증명.** $\lambda \in \Pi_i$라 하자. $g \ge 2$이므로 $j \ne i$인 묶음 $\Pi_j$가 있다. 조건 (i)에 의해 $\lambda$의 점마다 그것을 지나는 $\Pi_j$의 직선이 하나이고, 조건 (ii)에 의해 $\Pi_j$의 직선마다 $\lambda$의 점을 정확히 하나 지난다. 따라서 $\lambda$의 점과 $\Pi_j$의 직선이 일대일로 대응하고 $|\lambda| = n$이다. $\lambda \in \Pi_i \cap \Pi_j$이고 $i \ne j$이면 조건 (ii)에 의해 $\lambda \cap \lambda = \lambda$의 원소가 하나인데, $|\lambda| = n \ge 2$이므로 모순이다. 둘씩 서로소인 집합 $g$개의 합집합이므로 $|\mathcal{L}| = gn$이다.

**(2)의 증명.** (i): $1 \le i < j \le g$이고 $\lambda \in \Pi_i$, $\mu \in \Pi_j$라 하자. $i$번째 항이 $\lambda$이고 $j$번째 항이 $\mu$인 열을 주는 점은 $\lambda \cap \mu$의 점이고, 조건 (ii)에 의해 정확히 하나이다. 따라서 그런 열도 정확히 하나이다.

(ii): $\mathcal{A}$는 원소를 $n^2$개 갖는다(직교하는 라틴 방진과 직교 배열의 (3)의 (i)). $c \in X_i$에 대하여 $\lambda_{i,c} = \{a \in \mathcal{A} : a_i = c\}$로 쓰자. $a \in \mathcal{A}$가 속하는 $\lambda_{i,c}$는 $c = a_i$인 것 하나이다. $i \ne j$이면 같은 (3)의 (i)에 의해 $\lambda_{i,c} \cap \lambda_{j,d}$의 원소는 정확히 하나이다. 이것이 조건 (ii)이고, 특히 $\lambda_{i,c}$는 공집합이 아니므로 $c$가 다르면 $\lambda_{i,c}$도 다르다. 따라서 $|\Pi_i| = n$이다. 마지막 문장은 (i), (ii)와 직교하는 라틴 방진과 직교 배열의 (4)에서 나온다.

**(3)의 증명.** $\mathbb{Z}_2$는 원소가 $2$개인 체이다([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)). $x \cdot y$는 [[standard-bilinear-form-on-fn|Fⁿ 의 표준 쌍선형 형식]]이다. $\lambda$와 $\mu$가 직선이면 $v_\lambda \cdot v_\mu$는 $p_k \in \lambda \cap \mu$인 번호 $k$마다 $[1]$을 더한 것이므로
$$v_\lambda \cdot v_\mu = [\,|\lambda \cap \mu|\,]$$
이다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (2)의 (i), (7)의 (iii), (4)의 (iii)).

같은 묶음에 속하는 두 직선 $\lambda$, $\lambda'$에 대한 $v_\lambda + v_{\lambda'}$ 전체가 생성하는 선형 부호를 $H$라 하고 $h = \dim H$라 하자. $\lambda, \lambda' \in \Pi_i$이고 $\mu$가 직선이면
$$(v_\lambda + v_{\lambda'}) \cdot v_\mu = [0]$$
이다. 실제로 $\lambda = \lambda'$이면 $v_\lambda + v_{\lambda'} = 0$이다. $\lambda \ne \lambda'$이고 $\mu \notin \Pi_i$이면 왼쪽은 $[1] + [1] = [0]$이다. $\lambda \ne \lambda'$이고 $\mu \in \Pi_i$이면, $\Pi_i$의 서로 다른 두 직선은 만나지 않으므로 $|\lambda \cap \mu|$와 $|\lambda' \cap \mu|$는 $0$이거나 $n$이고, $n$이 짝수이므로 왼쪽은 $[0]$이다. [[dual-code|쌍대 부호]]의 (2)의 (i)과 (1)에 의해 모든 $v_\mu$가 선형 부호 $H^{\perp}$에 속하므로 $C \subseteq H^{\perp}$이다. $H^{\perp}$의 차원은 $N - h$이므로(같은 항목의 (3)) $|C| \le |H^{\perp}|$에서 $2^{\dim C} \le 2^{N - h}$이고(선형 부호의 (1)의 (iii)),
$$\dim C \le N - h$$
이다([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)).

한편 $1 \le i \le g$마다 $\lambda_i \in \Pi_i$를 하나 고르자. $\lambda \in \Pi_i$이면 $v_\lambda = v_{\lambda_i} + (v_{\lambda_i} + v_\lambda)$이므로, $C$는 $v_{\lambda_1}, \dots, v_{\lambda_g}$와 $H$의 기저([[basis-over-a-field|체 위의 기저와 좌표]])의 원소 $h$개가 생성한다. 선형 부호의 (2)의 (iii)에 의해 $\dim C \le g + h$이다. 두 부등식을 더하면 $2 \dim C \le N + g = n^2 + g$이다.

**(4)의 증명.** $r = gn$이라 하고 직선을 $\mu_1, \dots, \mu_r$로 늘어놓자. $k$번째 열이 $v_{\mu_k}$인 행렬을 $G \in M_{N \times r}(\mathbb{Z}_2)$라 하자. $\Lambda \subseteq \mathcal{L}$에 대하여 $y \in \mathbb{Z}_2^r$을, $\mu_k \in \Lambda$이면 $y_k = [1]$이고 아니면 $y_k = [0]$으로 정하면, $\Lambda$와 $y$는 일대일로 대응한다. $Gy$의 $l$번째 좌표는 $p_l \in \mu_k$이고 $\mu_k \in \Lambda$인 번호 $k$마다 $[1]$을 더한 것, 곧 $p_l$을 지나는 $\Lambda$의 직선의 개수의 동치류이다. 따라서 $\Lambda$가 짝수 직선 집합인 것은 정확히 $Gy = 0$일 때이다. 선형 부호의 (2)의 (ii)에 의해 $\operatorname{rank} G = \dim C$이고, (2)의 (i)에 의해 $\{y \in \mathbb{Z}_2^r : Gy = 0\}$은 차원이 $r - \dim C$인 선형 부호이다. 그 원소는 $2^{r - \dim C}$개이다(선형 부호의 (1)의 (iii)).

$n = 6$, $g = 4$이면 (3)에서 $2 \dim C \le 36 + 4 = 40$이므로 $\dim C \le 20$이고, 짝수 직선 집합은 $2^{24 - \dim C} \ge 2^4 = 16$개이다.
:::

## 예시와 반례

:::example[위수 2의 그물]
$P = \{1, 2, 3, 4\}$이고
$$
\begin{aligned}
\Pi_1 &= \{\{1, 2\}, \{3, 4\}\}, \\
\Pi_2 &= \{\{1, 3\}, \{2, 4\}\}, \\
\Pi_3 &= \{\{1, 4\}, \{2, 3\}\}
\end{aligned}
$$
이면 $(2, 3)$-그물입니다. 위수 $2$인 라틴 방진 하나에 해당합니다. 여섯 직선의 $v_\lambda$는 $\mathbb{Z}_2^4$에서 $[1]$이 짝수 개인 원소 전체를 생성하므로 $\dim C = 3$입니다. (3)의 부등식은 $6 \le 4 + 3$이고, 짝수 직선 집합은 (4)에 의해 $2^{6 - 3} = 8$개입니다. 점 $1$을 지나지 않는 세 직선 $\{3, 4\}, \{2, 4\}, \{2, 3\}$이 그 가운데 하나입니다. 점 $2$, $3$, $4$를 두 번씩 지납니다.
:::

:::counterexample[n이 홀수일 때의 차원]
$n = 3$이고 $g = 2$인 그물, 곧 $3 \times 3$ 칸의 가로줄 셋과 세로줄 셋을 봅시다. 여섯 직선이 $\mathbb{Z}_2^9$에서 생성하는 부호의 차원은 $5$입니다. 짝수 직선 집합이 $\emptyset$과 직선 전체의 둘뿐이어서 $2^{6 - \dim C} = 2$이기 때문입니다. (3)의 부등식은 $10 \le 9 + 2$로 여기서는 성립하지만, 증명의 핵심인 $(v_\lambda + v_{\lambda'}) \cdot v_\lambda = [0]$은 깨집니다. $|\lambda| = 3$이 홀수이므로 그 값은 $[1]$입니다. (3)의 증명은 $n$이 짝수일 때만 통합니다.
:::

## 확인 질문

:::check[묶음 두 개의 직선을 모두 모은 집합은 왜 짝수 직선 집합일까요?]
점마다 한 묶음에서 그것을 지나는 직선이 꼭 하나이므로, 두 묶음을 모두 모으면 모든 점을 두 번씩 지납니다. 같은 까닭으로 짝수 개의 묶음의 합집합은 언제나 짝수 직선 집합입니다.
:::

:::check[$n = 1$을 뺀 까닭은 무엇일까요?]
$n = 1$이면 점이 하나이고 모든 묶음이 $\{P\}$라는 같은 집합이 됩니다. 그러면 (1)의 $\Pi_i \cap \Pi_j = \emptyset$이 깨지고 직선의 개수도 $gn = g$가 아니라 $1$입니다. $n \ge 2$이면 직선 하나가 두 묶음에 함께 들 수 없습니다.
:::
