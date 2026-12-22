---
title: 블랜드 규칙
title_en: Bland's Rule
aliases: [블랜드의 규칙, 가장 작은 번호 규칙, 심플렉스 방법의 끝남, Bland's rule, least index rule, lowest index rule, anti-cycling rule, finiteness of the simplex method]
kind: theorem
field: optimization
msc: ["90C05"]
level: undergrad
summary: 심플렉스 방법의 단계마다 나가는 번호와 들어오는 번호를 될 수 있는 대로 가장 작은 것으로 잡으면, 같은 기저 번호 집합으로 되돌아오는 일이 없다. 그래서 가능한 기저 번호 집합의 개수보다 많은 집합을 거치지 않고 최적해에 이르거나 문제가 위로 유계가 아님을 확인하고 끝난다. 이로부터 최적 극점과 쌍대 문제의 최적해가 함께 있다는 것이 파르카스 보조정리 없이 나온다.
requires: [finite-set, pigeonhole-principle, well-ordering-principle, recursion-theorem, maximum-of-finite-set, order-properties-of-reals, sum-over-a-finite-set, sum-over-a-finite-set-in-an-abelian-group, matrix, rank-of-a-matrix, standard-inner-product, inner-product-space, polyhedron, extreme-point, extreme-points-of-a-polyhedron, linear-program, dual-linear-program, basis-index-set, simplex-step]
proof: full
sources:
  - ref: yang-facet-pivot
    loc: "4.10 Finite iterations of the facet pivot simplex algorithm, pp.19–20"
    checked: original
    note: "출처는 꼭짓점을 옮겨 가는 심플렉스 방법이 되돌아오지 않으면 유한 번에 최적해를 찾고 블랜드 규칙을 쓰면 그렇다고 진술하면서 R. G. Bland 의 논문을 인용한다(p.19). 이어서 출처가 제안하는 facet pivot 방법에서, 블랜드 규칙과 비슷하게 들어오는 제약을 고를 때와 떠나는 제약이 여럿일 때 가장 작은 번호를 잡으면 유한 번에 끝난다고 적고, 그 정리(Theorem 4.7, p.20)도 다른 논문을 인용해 진술한다. 기저의 개수가 조합의 수 이하로 유한하다는 것과 되돌아올 때 목적함수의 값이 변하지 않는다는 말도 p.19 에 있다."
  - ref: allamigeon-katz-convex-polyhedra
    loc: "3.3. Pivoting, p.7; 3.2. Reduced Costs, p.6; 5.1. Phase II, p.10; 8. Conclusion, p.17"
    checked: original
    note: "여러 basis 가 한 점에 대응하는 것이 심플렉스 방법이 끝나는 데 유일한 장애라고 적고(p.7), 이 논문은 블랜드 규칙 대신 사전식 규칙(lexicographic rule)을 구현했다고 적는다(p.17). 심플렉스 방법이 끝난다는 것에서 쌍대성 정리가 나온다는 (3)의 발상이 p.6 에 있다. 같은 기저가 두 번 나오지 않고 기저가 유한 개이므로 끝난다는 논법은 사전식 규칙에 대하여 p.10 에 있다."
  - ref: hall-mckinnon-cycling
    loc: "1 Introduction, p.1; 2 Introductory example, 식 (1), pp.3–4"
    checked: original
    note: "덧붙임 '다른 규칙으로 되돌아오는 예'의 근거이다. 단계마다 값이 커지면 유한 번에 끝난다는 것과, 값이 변하지 않는 단계가 이어져 앞의 basis 로 되돌아올 수 있다는 것이 p.1 에 있다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$m$, $n$이 자연수이고 $A$가 $m \times n$ [[matrix|행렬]], $b \in \mathbb{R}^m$, $c \in \mathbb{R}^n$이라 하자. $\operatorname{rank} A = n$이고 $P = \{x \in \mathbb{R}^n : Ax \le b\} \ne \emptyset$이라 하자. 주어진 문제는 $P$ 위에서 $\langle c, x \rangle$를 최대화하는 부등식 꼴의 [[linear-program|선형계획 문제]]이다. $r_j$는 $A$의 $j$번째 행이고, 기저 번호 집합, $x_B$, $u_B$, $y_B$는 [[basis-index-set|기저 번호 집합과 그것이 정하는 점]]의 것이다. $A$의 가능한 기저 번호 집합 전체의 집합을 $\mathcal{B}$라 하자. 그 항목의 (1)과 (3)에 의해 $\mathcal{B}$는 공집합이 아닌 유한집합이고 $|\mathcal{B}| \le C(m, n)$이다.

**블랜드 규칙.** $B \in \mathcal{B}$라 하자. $N(B) \in \mathcal{B}$를 다음과 같이 정한다.

- 모든 $k \in B$에서 $u_B(k) \ge 0$이면 $B$는 **최적으로 끝난다**고 하고 $N(B) = B$로 둔다.
- 그렇지 않으면 $u_B(i) < 0$인 $i \in B$ 가운데 **가장 작은 번호**를 $i$라 하고, 이 $B$와 $i$에 대한 [[simplex-step|심플렉스 방법의 한 단계]]의 $d$와 $J$를 만든다.
  - $J = \emptyset$이면 $B$는 **유계가 아닌 것으로 끝난다**고 하고 $N(B) = B$로 둔다.
  - $J \ne \emptyset$이면, 그 항목의 (3)의 $\lambda$를 이루는 $j \in J$ 가운데 **가장 작은 번호**를 $j$라 하고 $N(B) = (B - \{i\}) \cup \{j\}$로 둔다.

앞의 두 경우를 통틀어 $B$가 **끝난 것**이라 한다. $B_1 \in \mathcal{B}$에 대하여, $B_{t+1} = N(B_t)$로 [[recursion-theorem|재귀적으로 정의한]] 함수 $\mathbb{N} \to \mathcal{B}$의 $t$에서의 값을 $B_t$로 쓰고, 이것을 $B_1$에서 시작하는 **블랜드 규칙**(Bland's rule)의 열이라 한다.

다음이 성립한다. $B_1 \in \mathcal{B}$는 임의이다.

1. (끝난다) $B_T$가 끝난 것인 자연수 $T$가 있다. 가장 작은 그런 $T$에 대하여 $B_1, \dots, B_T$는 서로 다르고, 따라서 $T \le |\mathcal{B}| \le C(m, n)$이다.
2. (끝났을 때) $T$가 (1)의 가장 작은 수라 하자.
   - (i) $B_T$가 최적으로 끝나면 $x_{B_T}$는 $P$의 극점이고 주어진 문제의 최적해이며, $y_{B_T}$는 쌍대 문제의 최적해이다.
   - (ii) $B_T$가 유계가 아닌 것으로 끝나면 주어진 문제는 위로 유계가 아니다.
   - (iii) 둘 가운데 어느 쪽으로 끝나는지는 $B_1$에 따라 달라지지 않는다. 최적으로 끝나는 것은 정확히 주어진 문제가 위로 유계일 때이다.
3. (따름정리) 주어진 문제가 위로 유계이면, 모든 $k \in B$에서 $u_B(k) \ge 0$인 $B \in \mathcal{B}$가 있다. 이 $B$에 대하여 $x_B$는 $P$의 극점인 최적해, $y_B$는 쌍대 문제의 최적해이고 두 최적값은 같다. (1)–(3)의 증명은 파르카스 보조정리와 강 쌍대성 정리를 쓰지 않는다.
:::

:::english
Let $m$, $n$ be natural numbers, let $A$ be an $m \times n$ matrix, $b \in \mathbb{R}^m$ and $c \in \mathbb{R}^n$. Suppose $\operatorname{rank} A = n$ and $P = \{x \in \mathbb{R}^n : Ax \le b\} \ne \emptyset$. The given problem is the linear program in inequality form that maximizes $\langle c, x \rangle$ over $P$. Let $r_j$ be the $j$-th row of $A$; bases, $x_B$, $u_B$ and $y_B$ are those of the entry on bases. Let $\mathcal{B}$ be the set of all feasible bases of $A$. It is a nonempty finite set and $|\mathcal{B}| \le C(m, n)$.

**Bland's rule.** Let $B \in \mathcal{B}$. We define $N(B) \in \mathcal{B}$ as follows.

- If $u_B(k) \ge 0$ for every $k \in B$, we say that $B$ **ends with an optimum** and put $N(B) = B$.
- Otherwise let $i$ be the **smallest index** in $B$ with $u_B(i) < 0$, and form $d$ and $J$ of one step of the simplex method for this $B$ and $i$.
  - If $J = \emptyset$, we say that $B$ **ends as unbounded** and put $N(B) = B$.
  - If $J \ne \emptyset$, let $j$ be the **smallest index** in $J$ that attains the number $\lambda$ of (3) of that entry, and put $N(B) = (B - \{i\}) \cup \{j\}$.

In the first two cases we say that $B$ is **final**. For $B_1 \in \mathcal{B}$, we write $B_t$ for the value at $t$ of the function $\mathbb{N} \to \mathcal{B}$ defined recursively by $B_{t+1} = N(B_t)$, and call this the sequence of **Bland's rule** starting at $B_1$.

The following hold for every $B_1 \in \mathcal{B}$.

1. (Termination) There is a natural number $T$ such that $B_T$ is final. For the smallest such $T$, the sets $B_1, \dots, B_T$ are distinct, and hence $T \le |\mathcal{B}| \le C(m, n)$.
2. (At the end) Let $T$ be the smallest number of (1).
   - (i) If $B_T$ ends with an optimum, then $x_{B_T}$ is an extreme point of $P$ and an optimal solution of the given problem, and $y_{B_T}$ is an optimal solution of the dual problem.
   - (ii) If $B_T$ ends as unbounded, then the given problem is not bounded above.
   - (iii) Which of the two happens does not depend on $B_1$. The sequence ends with an optimum exactly when the given problem is bounded above.
3. (Corollary) If the given problem is bounded above, there is $B \in \mathcal{B}$ with $u_B(k) \ge 0$ for every $k \in B$. For this $B$, $x_B$ is an optimal solution that is an extreme point of $P$, $y_B$ is an optimal solution of the dual problem, and the two optimal values are equal. The proof of (1)–(3) uses neither Farkas' lemma nor the strong duality theorem.
:::

## 직관

구석에서 구석으로 걸을 때마다 높이가 올라간다면 같은 구석으로 돌아올 수 없습니다. 구석은 유한 개이므로 언젠가는 멈춥니다. 걱정거리는 높이가 그대로인 단계, 곧 $\lambda = 0$인 단계뿐입니다. 그때는 같은 구석에 선 채로 구석을 부르는 번호의 집합만 바꾸게 되고, 이름을 이리저리 바꾸다가 처음 이름으로 돌아올 위험이 있습니다.

블랜드 규칙은 갈림길마다 가장 작은 번호를 잡으라고만 합니다. 이것이 왜 되돌아옴을 막는지 보려면 되돌아왔다고 해 보고, 그동안 드나든 번호 가운데 가장 큰 $r$를 지켜봅니다. $r$는 어느 순간 나갔고 어느 순간 들어왔습니다. 가장 큰 번호인 $r$가 뽑혔다는 것은 두 순간 모두 더 작은 번호 가운데 뽑힐 자격이 있는 것이 없었다는 뜻입니다.

나가는 순간의 정보는 $c$를 행들의 일차결합으로 쓴 식에 들어 있고, 들어오는 순간의 정보는 걸어가는 방향 $d$에 들어 있습니다. $c$와 $d$의 내적을 그 식으로 계산하면, $r$보다 작은 번호, $r$ 자신, $r$보다 큰 번호의 몫이 모두 $0$ 이하가 됩니다. 그런데 $d$는 값을 키우는 방향이므로 내적은 양수여야 합니다. 이 모순이 증명의 전부입니다.

규칙의 두 부분이 모두 쓰입니다. 나가는 번호를 가장 작게 잡는다는 것은 나가는 순간 더 작은 번호의 계수가 $0$ 이상이라는 데, 들어오는 번호를 가장 작게 잡는다는 것은 들어오는 순간 더 작은 번호가 비 $0$을 이루지 않는다는 데 쓰입니다.

## 증명

:::idea
되돌아왔다고 하면 그 사이의 모든 단계에서 $\lambda = 0$이고 점 $x_B$가 변하지 않는다. 그 사이에 드나든 번호 가운데 가장 큰 $r$를 잡고, $r$가 나가는 때의 $u_B$로 $c$를 쓴 식과 $r$가 들어오는 때의 방향 $d$의 내적을 번호의 크기에 따라 나누어 본다.
:::

:::hint
$B_p = B_q$이고 그 사이에 끝난 것이 없으면, 번호 $k$가 그 사이에 한 번이라도 나갔다면 들어온 적도 있고, 들어왔다면 나간 적도 있다.
:::

:::hint
$r$가 나가는 때 $\tau$와 들어오는 때 $\sigma$를 잡으면 $\langle c, d_\sigma \rangle > 0$이고 $c = \sum_{k \in B_\tau} u_{B_\tau}(k)\,r_k$이다. $u_{B_\tau}(k)\langle r_k, d_\sigma \rangle > 0$인 $k$가 $r$보다 클 때, 같을 때, 작을 때를 따로 보자.
:::

:::proof
**정의에 관한 확인.** 공집합이 아닌 정수의 집합 $\{i \in B : u_B(i) < 0\}$과, 심플렉스 방법의 한 단계의 (3)의 최솟값을 이루는 $j$ 전체의 집합은 각각 [[well-ordering-principle|최소 원소]]를 가지므로 $i$와 $j$가 정해지고, 같은 (3)의 (i)에 의해 $N(B) \in \mathcal{B}$이다. 따라서 $N : \mathcal{B} \to \mathcal{B}$는 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수이고, 재귀 정리를 $X = \mathcal{B}$와 $g(t, B) = N(B)$에 쓰면 열 $B_1, B_2, \dots$가 정확히 하나 있다.

**되돌아오지 않는다는 것.** 다음 $(\ast)$를 보이자.

$(\ast)$ $p < q$인 자연수 $p$, $q$에서 $B_p = B_q$이면, $p \le t < q$이고 $B_t$가 끝난 것인 $t$가 있다.

그렇지 않다고 하자. $\Theta = \{t \in \mathbb{N} : p \le t < q\}$로 두면 모든 $t \in \Theta$에서 $B_t$는 끝난 것이 아니다. $t \in \Theta$마다 $N(B_t)$를 정할 때의 $i$, $j$, $d$, $J$, $\lambda$를 $i_t$, $j_t$, $d_t$, $J_t$, $\lambda_t$로 쓰자. $B_{t+1} = (B_t - \{i_t\}) \cup \{j_t\}$이고, $i_t \in B_t$, $j_t \notin B_t$이다.

*첫째, 점이 변하지 않는다.* 한 단계의 (3)의 (ii)에 의해 모든 $t \in \Theta$에서 $\langle c, x_{B_t} \rangle \le \langle c, x_{B_{t+1}} \rangle$이다. $B_p = B_q$이므로 처음 값과 마지막 값이 같고, 따라서 모든 $t \in \Theta$에서 등호가 성립한다. 같은 (ii)에 의해 $\lambda_t = 0$이고, (3)의 (i)에 의해 $x_{B_{t+1}} = x_{B_t}$이다. 그러므로 $p \le t \le q$인 모든 $t$에서 $x_{B_t}$는 같은 점이다. 이 점을 $x^*$라 하자.

*둘째, 가장 큰 번호를 잡는다.* $\{i_t : t \in \Theta\}$는 공집합이 아닌 유한집합이므로 [[maximum-of-finite-set|최댓값]] $r$를 갖는다. $i_\tau = r$인 $\tau \in \Theta$를 하나 잡자. 그러면 $r \in B_\tau$이고 $r \notin B_{\tau+1}$이다. $j_\sigma = r$인 $\sigma \in \Theta$가 있다. 그런 $\sigma$가 없으면 $r$는 $\Theta$의 어느 단계에서도 들어오지 않으므로, $t \in \Theta$이고 $r \notin B_t$이면 $r \notin B_{t+1}$이다. $r \notin B_{\tau+1}$에서 시작하면 $r \notin B_q = B_p$이고, 다시 $B_p$에서 시작하면 $r \notin B_\tau$가 되어 모순이기 때문이다. $\sigma$를 하나 잡자.

*셋째, $r$보다 큰 번호는 드나들지 않는다.* $k > r$이라 하자. $k$는 $\Theta$의 어느 단계에서도 나가지 않으므로, $t \in \Theta$이고 $k \in B_t$이면 $k \in B_{t+1}$이다. 따라서 $k$가 $B_p, \dots, B_q$ 가운데 하나에 들면 그 뒤로 $B_q$까지 모두에 들고, $B_q = B_p$이므로 $B_p$부터 $B_q$까지 모두에 든다. 특히 $k \in B_\tau$이면 $k \in B_\sigma$이다.

*넷째, 모순을 얻는다.* $u = u_{B_\tau}$, $d = d_\sigma$로 쓰자. 한 단계의 (1)에 의해 $\langle c, d \rangle > 0$이다. $c = \sum_{k \in B_\tau} u(k)\,r_k$이고 $\langle \cdot, d \rangle$은 [[inner-product-space|내적과 내적공간]]의 (1)에 의해 선형사상이므로 [[sum-over-a-finite-set-in-an-abelian-group|아벨군에서의 합]]의 (5)의 (i)에 의해
$$
0 < \langle c, d \rangle = \sum_{k \in B_\tau} u(k)\langle r_k, d \rangle
$$
이다. 모든 항이 $0$ 이하이면 합도 $0$ 이하이므로([[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii)), $u(k)\langle r_k, d \rangle > 0$인 $k \in B_\tau$가 있다. 이 $k$를 $r$와 비교한다.

- $k > r$인 경우. 셋째에 의해 $k \in B_\sigma$이다. $i_\sigma \le r < k$이므로 $k \ne i_\sigma$이고, 한 단계의 (1)에 의해 $\langle r_k, d \rangle = 0$이다. 이것은 $u(k)\langle r_k, d \rangle > 0$과 모순이다.
- $k = r$인 경우. $r = i_\tau$이므로 $u(r) < 0$이다. $r = j_\sigma \in J_\sigma$이므로 $\langle r_r, d \rangle > 0$이다($r_r$는 $r$번째 행이다). 따라서 $u(r)\langle r_r, d \rangle < 0$이 되어 모순이다.
- $k < r$인 경우. $r = i_\tau$는 $u$의 값이 음인 가장 작은 번호이므로 $u(k) \ge 0$이고, 곱이 양수이므로 $u(k) > 0$이고 $\langle r_k, d \rangle > 0$이다. 곧 $k \in J_\sigma$이다. $k \in B_\tau$이고 $x_{B_\tau} = x^* = x_{B_\sigma}$이므로 $\langle r_k, x_{B_\sigma} \rangle = b_k$이고, $k$에서의 비 $\frac{b_k - \langle r_k, x_{B_\sigma} \rangle}{\langle r_k, d \rangle}$는 $0 = \lambda_\sigma$이다. 그러므로 $k$는 $\sigma$번째 단계의 최솟값을 이루는 번호이고 $j_\sigma = r$보다 작다. 이것은 $j_\sigma$가 그런 번호 가운데 가장 작다는 것과 모순이다.

세 경우가 모두 모순이므로 $(\ast)$가 성립한다.

**(1)의 증명.** $L = |\mathcal{B}|$라 하자. $\{1, \dots, L + 1\}$에서 $\mathcal{B}$로 $t$를 $B_t$에 보내는 함수는 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 단사가 아니므로 $1 \le p < q \le L + 1$이고 $B_p = B_q$인 $p$, $q$가 있다. $(\ast)$에 의해 $B_t$가 끝난 것인 $t$가 있다. 가장 작은 그런 수를 $T$라 하자([[well-ordering-principle|정렬 원리]]의 2). $1 \le p < q \le T$이고 $B_p = B_q$이면 $(\ast)$에 의해 $t < q \le T$이고 $B_t$가 끝난 것인 $t$가 있어 $T$가 가장 작다는 것과 모순이다. 따라서 $B_1, \dots, B_T$는 서로 다르고, 비둘기집 원리의 2에 의해 $T \le L$이다.

**(2)의 증명.** (i) 기저 번호 집합 항목의 (3)에 의해 $x_{B_T}$는 극점이고, (5)의 (i)에 의해 $x_{B_T}$와 $y_{B_T}$는 최적해이다. (ii) 한 단계의 (2)이다. (iii) 최적해가 있으면 주어진 문제는 [[linear-program|선형계획 문제]]의 (1)에 의해 위로 유계이다. 따라서 (i), (ii)에 의해 $B_T$가 최적으로 끝나는 것은 정확히 주어진 문제가 위로 유계일 때이고, 이 조건은 $B_1$과 관계없다.

**(3)의 증명.** $\mathcal{B} \ne \emptyset$이므로 $B_1 \in \mathcal{B}$를 하나 잡고 (1)의 $T$를 잡는다. (2)의 (iii)에 의해 $B_T$는 최적으로 끝나므로 $B = B_T$가 구하는 집합이다. 최적값이 같다는 것은 기저 번호 집합 항목의 (4)의 $\langle b, y_B \rangle = \langle c, x_B \rangle$이다. 이 증명이 기저 번호 집합 항목에서 쓴 것은 (1), (3), (4)와 (5)의 (i)이고, 이들과 심플렉스 방법의 한 단계, 다면체의 극점, 약 쌍대성의 증명은 파르카스 보조정리와 강 쌍대성 정리를 쓰지 않는다.
:::

## 예시와 반례

:::example[시작에 따라 거치는 집합이 달라지는 문제]
$0 \le x_1 \le 1$, $0 \le x_2 \le 1$에서 $x_1 + x_2$를 최대화합시다. 행을 $(1, 0)$, $(0, 1)$, $(-1, 0)$, $(0, -1)$의 차례로 놓으면 $\mathcal{B} = \{\{1, 2\}, \{1, 4\}, \{2, 3\}, \{3, 4\}\}$입니다. $\{1, 3\}$과 $\{2, 4\}$는 행들이 서로 배수라서 기저 번호 집합이 아닙니다.

$B_1 = \{3, 4\}$에서 시작하면 $u(3) = u(4) = -1$이므로 $3$이 나가고 $1$이 들어와 $\{1, 4\}$가 되고, 이어 $4$가 나가고 $2$가 들어와 $\{1, 2\}$에서 최적으로 끝납니다. $T = 3$입니다. $B_1 = \{2, 3\}$에서 시작하면 $3$이 나가고 $1$이 들어와 $T = 2$입니다. 두 경우 모두 (2)의 (iii)대로 최적으로 끝납니다.
:::

:::remark[다른 규칙으로 되돌아오는 예]
가장 작은 번호가 아닌 규칙으로는 되돌아올 수 있습니다. 홀과 매키넌의 논문은 변수가 네 개이고 $x \ge 0$ 말고 부등식이 두 개인 문제를 들어, 들어올 변수는 계수(reduced cost)가 가장 작은 음수인 것으로 고르고, 나갈 변수가 여럿이면 피벗이 가장 큰 것으로 고르는 규칙이 여섯 단계마다 처음으로 되돌아오는 것을 계산해 보입니다. 그동안 변수의 값은 모두 $0$입니다. 같은 논문은 그런 예가 실제로는 매우 드물어 보인다고 적습니다.
:::

:::counterexample[끝난 때의 집합이 시작에 따라 다른 문제]
$n = 1$에서 $x_1 \le 1$, $2x_1 \le 2$이고 $x_1$을 최대화하면 $\{1\}$과 $\{2\}$가 모두 가능한 기저 번호 집합이고, 계수는 $1$과 $\tfrac{1}{2}$이므로 둘 다 처음부터 최적으로 끝난 것입니다. (2)의 (iii)은 끝나는 방식이 같다는 말이지, 끝날 때의 집합 $B_T$가 같다는 말이 아닙니다.
:::

## 확인 질문

:::check[모든 가능한 기저 번호 집합 $B$에서 $I(x_B) = B$이면 규칙 없이도 끝납니까?]
그렇습니다. 심플렉스 방법의 한 단계의 (4)에 의해 모든 단계에서 $\lambda > 0$이고, (3)의 (ii)에 의해 목적함수의 값이 단계마다 커집니다. 그래서 $i$와 $j$를 어떻게 잡든 같은 집합으로 되돌아올 수 없고, $\mathcal{B}$는 유한집합이므로 끝납니다.
:::

:::check[$(\ast)$의 증명에서 $r$가 가장 크다는 것은 어디에 쓰입니까?]
$k > r$인 경우에 쓰입니다. $r$보다 큰 번호는 그 사이에 나가지 않으므로 $B_\tau$에 든 $k$가 $B_\sigma$에도 들고, $k \ne i_\sigma$이므로 $d_\sigma$와 $r_k$가 직교합니다. $r$가 가장 크지 않으면 $r$보다 큰 $k$가 $B_\tau$에는 들지만 $B_\sigma$에는 들지 않을 수 있어 이 논법이 막힙니다.
:::
