---
title: 하멜 기저
title_en: "Hamel Bases"
aliases: [무한 차원 벡터공간의 기저, 연속이 아닌 가법 함수, Hamel basis, discontinuous additive function]
kind: theorem
field: linear-algebra
msc: ["15A03", "03E25", "39B22"]
level: undergrad
proof: full
summary: "체 위의 벡터공간의 부분집합 가운데 벡터마다 유한 개의 원소의 일차결합으로 나타내는 방법이 하나뿐인 것을 하멜 기저로 정하고, 벡터공간을 정렬할 수 있으면 하멜 기저가 있다는 것을 증명한다. ℝ 을 정렬할 수 있으면 유리수체 위의 벡터공간 ℝ 의 하멜 기저가 있고, 그런 기저는 연속이 아닌 가법 함수를 준다."
requires: [vector-space-over-a-field, span-and-independence-over-a-field, field, well-ordered-set, rational-numbers-field, real-number-arithmetic, continuous-function, intermediate-value-theorem, open-and-closed-sets-of-reals, well-ordering-principle, operations-on-countable-sets, rationals-are-countable, reals-and-power-set-of-naturals]
sources:
  - ref: mathlib4-perfect-sets-and-bases
    loc: "Basis.ofVectorSpace, exists_basis, LinearAlgebra/Basis/VectorSpace.lean:152–179; map_real_smul, Topology/Instances/RealVectorSpace.lean:22–29"
    checked: original
    note: "출처는 나눗셈환 위의 모든 벡터공간에 기저가 있다는 것을 선택 공리로 증명한다. (4)는 V 의 정렬을 가정으로 두고 정렬의 최소 원소로 증명했다. 뒤의 정리는 실수 위의 위상 벡터공간 사이의 연속인 가법 함수가 실수배를 지킨다는 것이고, (5)의 (iii)이 연속이라는 가정을 빼면 안 된다는 것을 보인다."
  - ref: brendle-et-al-no-well-ordering-of-reals
    loc: "1절 p.1, Definition 2.1 (v) p.2"
    checked: original
    note: "출처는 하멜 기저를 ℚ 위의 벡터공간 ℝ 의 극대 일차독립 부분집합으로 정한다. 이 항목은 체 위의 벡터공간 전체에서 생성과 일차독립으로 정했다. 역사와 맥락의 서술은 1절의 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$F$를 [[field|체]], $V$를 $F$ 위의 벡터공간이라 하자. 벡터공간과 합의 기호는 [[vector-space-over-a-field|체 위의 벡터공간]], 유한 열의 생성 $\operatorname{span}_F(v_1, \dots, v_n)$과 일차독립, 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이다. 그 항목의 생성은 벡터의 유한 열에 대한 것이다. 정렬할 수 있다는 것은 [[well-ordered-set|정렬집합]]의 것이다.

**부분집합의 생성.** $S \subseteq V$일 때, $S$의 원소로 된 어떤 유한 열 $v_1, \dots, v_n$($n \ge 0$)에 대하여 $v \in \operatorname{span}_F(v_1, \dots, v_n)$인 $v \in V$ 전체의 집합을 $\operatorname{span}_F[S]$로 쓴다. $S$가 무한집합이어도 원소마다 유한 열 하나만 쓴다. $\operatorname{span}_F[\emptyset] = \{0_V\}$이다.

**하멜 기저.** $B \subseteq V$가 $V$의 ($F$ 위의) **하멜 기저**(Hamel basis)인 것은 정확히 다음 둘이 모두 성립할 때이다.

- (가) 모든 $b \in B$에서 $b \notin \operatorname{span}_F[B - \{b\}]$이다.
- (나) $\operatorname{span}_F[B] = V$이다.

다음이 성립한다.

1. (부분집합의 생성) $S \subseteq V$이면 $\operatorname{span}_F[S]$는 $S$를 포함하는 $V$의 부분공간이고, $S$를 포함하는 모든 부분공간에 포함된다. $\operatorname{span}_F[S]$의 원소는 $S$의 서로 다른 원소로 된 어떤 유한 열의 일차결합이다.
2. (일차독립) $B \subseteq V$가 (가)를 만족하는 것은 정확히 $B$의 서로 다른 원소로 된 모든 유한 열이 일차독립일 때이다.
3. (좌표) $B$가 $V$의 하멜 기저라 하자. $b \in B$와 $v \in V$마다 $v - \alpha b \in \operatorname{span}_F[B - \{b\}]$인 $\alpha \in F$가 정확히 하나 있다. 이 $\alpha$를 $\xi_b(v)$로 쓰고, 함수 $\xi_b : V \to F$를 $b$의 **좌표함수**라 한다.
   - (i) 모든 $u, v \in V$와 $\alpha \in F$에서 $\xi_b(u + v) = \xi_b(u) + \xi_b(v)$이고 $\xi_b(\alpha v) = \alpha\, \xi_b(v)$이다. 또 $\xi_b(b) = 1$이고, $b$와 다른 $b' \in B$에서 $\xi_b(b') = 0$이다.
   - (ii) (표현은 하나뿐이다) $b_1, \dots, b_n$이 $B$의 서로 다른 원소의 열이고 $v = \sum_{k=1}^{n} \alpha_k b_k$이면, 모든 $k$에서 $\alpha_k = \xi_{b_k}(v)$이고, 이 열에 나오지 않는 $b \in B$에서 $\xi_b(v) = 0$이다.
4. (정렬이 주는 하멜 기저) $\sqsubseteq$가 $V$ 위의 정렬 순서이면
   $$
   \begin{aligned}
   B = \{&x \in V : \\
   &x \notin \operatorname{span}_F[V_{\sqsubset x}]\}
   \end{aligned}
   $$
   는 $V$의 하멜 기저이다. 여기서 $V_{\sqsubset x} = \{t \in V : t \sqsubset x\}$이다. 따라서 $V$를 정렬할 수 있으면 $V$의 하멜 기저가 있다.
5. (유리수체 위의 실수) $\mathbb{R}$은 실수의 덧셈과, 실수의 곱셈을 $\mathbb{Q} \times \mathbb{R}$로 제한한 스칼라배로 유리수체 $\mathbb{Q}$ 위의 벡터공간이다.
   - (i) $\mathbb{R}$을 정렬할 수 있으면 이 벡터공간의 하멜 기저가 있다.
   - (ii) 이 벡터공간의 하멜 기저는 모두 무한집합이다.
   - (iii) $B$가 이 벡터공간의 하멜 기저이고 $b \in B$이면, 좌표함수 $f = \xi_b$를 $\mathbb{R}$에서 $\mathbb{R}$로의 함수로 본 것은 모든 $x, y \in \mathbb{R}$에서 $f(x + y) = f(x) + f(y)$이고 값이 모두 유리수이지만, 연속함수가 아니다. 또 모든 $x \in \mathbb{R}$에서 $f(x) = cx$인 실수 $c$가 없다.
:::

:::english
Let $F$ be a field and $V$ a vector space over $F$. Sums, the span $\operatorname{span}_F(v_1, \dots, v_n)$ of a finite list, linear independence, subspaces and well-orderability are as in the earlier entries. The span of the earlier entry is defined for finite lists of vectors.

**The span of a subset.** For $S \subseteq V$, we write $\operatorname{span}_F[S]$ for the set of all $v \in V$ such that $v \in \operatorname{span}_F(v_1, \dots, v_n)$ for some finite list $v_1, \dots, v_n$ ($n \ge 0$) of elements of $S$. Even if $S$ is infinite, only one finite list is used for each element. We have $\operatorname{span}_F[\emptyset] = \{0_V\}$.

**Hamel bases.** $B \subseteq V$ is a **Hamel basis** of $V$ (over $F$) if and only if the following two both hold.

- (a) $b \notin \operatorname{span}_F[B - \{b\}]$ for every $b \in B$.
- (b) $\operatorname{span}_F[B] = V$.

The following hold.

1. (Spans of subsets) If $S \subseteq V$, then $\operatorname{span}_F[S]$ is a subspace of $V$ containing $S$, and it is contained in every subspace containing $S$. Every element of $\operatorname{span}_F[S]$ is a linear combination of some finite list of distinct elements of $S$.
2. (Linear independence) $B \subseteq V$ satisfies (a) if and only if every finite list of distinct elements of $B$ is linearly independent.
3. (Coordinates) Let $B$ be a Hamel basis of $V$. For each $b \in B$ and $v \in V$ there is exactly one $\alpha \in F$ with $v - \alpha b \in \operatorname{span}_F[B - \{b\}]$. We write $\xi_b(v)$ for this $\alpha$ and call the function $\xi_b : V \to F$ the **coordinate function** of $b$.
   - (i) $\xi_b(u + v) = \xi_b(u) + \xi_b(v)$ and $\xi_b(\alpha v) = \alpha\, \xi_b(v)$ for all $u, v \in V$ and $\alpha \in F$. Moreover $\xi_b(b) = 1$, and $\xi_b(b') = 0$ for $b' \in B$ different from $b$.
   - (ii) (The expression is unique) If $b_1, \dots, b_n$ is a list of distinct elements of $B$ and $v = \sum_{k=1}^{n} \alpha_k b_k$, then $\alpha_k = \xi_{b_k}(v)$ for every $k$, and $\xi_b(v) = 0$ for every $b \in B$ not occurring in the list.
4. (A Hamel basis given by a well-order) If $\sqsubseteq$ is a well-order on $V$, then
   $$
   \begin{aligned}
   B = \{&x \in V : \\
   &x \notin \operatorname{span}_F[V_{\sqsubset x}]\}
   \end{aligned}
   $$
   is a Hamel basis of $V$, where $V_{\sqsubset x} = \{t \in V : t \sqsubset x\}$. Hence if $V$ is well-orderable, then $V$ has a Hamel basis.
5. (The reals over the rationals) With the addition of real numbers and the multiplication of real numbers restricted to $\mathbb{Q} \times \mathbb{R}$ as scalar multiplication, $\mathbb{R}$ is a vector space over the field $\mathbb{Q}$ of rational numbers.
   - (i) If $\mathbb{R}$ is well-orderable, then this vector space has a Hamel basis.
   - (ii) Every Hamel basis of this vector space is an infinite set.
   - (iii) If $B$ is a Hamel basis of this vector space and $b \in B$, then the coordinate function $f = \xi_b$, regarded as a function from $\mathbb{R}$ to $\mathbb{R}$, satisfies $f(x + y) = f(x) + f(y)$ for all $x, y \in \mathbb{R}$ and takes only rational values, but it is not a continuous function. Moreover there is no real number $c$ with $f(x) = cx$ for all $x \in \mathbb{R}$.
:::

## 직관

벡터들을 한 줄로 세워 놓고 앞에서부터 차례로 심사한다고 합시다. 지금 온 벡터가 이미 지나간 벡터들의 일차결합이면 돌려보내고, 아니면 뽑습니다. 유한 차원에서 생성하는 열을 기저로 줄일 때 하는 일과 같습니다. 줄이 무한히 길어도 줄이 정렬되어 있으면 이 심사가 통합니다. 뽑힌 벡터들은 서로 겹치는 정보가 없고, 돌려보낸 벡터는 앞의 것들로 만들어지며, 그 앞의 것들도 결국 뽑힌 것들로 만들어집니다.

일차결합은 늘 유한 개만 더합니다. 급수처럼 무한히 더하는 것은 허용하지 않습니다. 그래서 $\mathbb{R}$을 $\mathbb{Q}$ 위의 벡터공간으로 보면 기저가 무한집합이어야 합니다. 그 기저의 좌표 하나를 읽는 함수는 덧셈을 지키지만 그래프가 직선이 아닙니다. 유리수 값만 가지면서 서로 다른 두 값을 가지므로 연속일 수도 없습니다.

## 증명

:::idea
(4)에서 $V$의 원소 가운데 $B$로 만들어지지 않는 것이 있다면 가장 앞의 것을 봅니다. 일차독립은 $0_V$을 만드는 일차결합에서 계수가 $0$이 아닌 가장 뒤의 벡터를 나머지로 풀어 보면 나옵니다. (3)은 $b$를 뺀 나머지의 생성에 견주어 $b$의 몫을 읽는 것입니다. (5)의 불연속은 사잇값 정리와 무리수의 존재에서 나옵니다.
:::

:::hint
같은 벡터가 두 번 나오는 열에서 뒤의 것을 지우면 생성은 어떻게 될까요?
:::

:::hint
(3)에서 $v - \alpha b \in \operatorname{span}_F[B - \{b\}]$인 $\alpha$가 있는 $v$ 전체는 부분공간입니까? $B$의 원소는 모두 거기에 드나요?
:::

:::proof
"생성 (n)"은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], "벡터 (n)"은 [[vector-space-over-a-field|체 위의 벡터공간]]의 번호이다. (가)와 (나)는 하멜 기저의 두 조건이다.

**1의 증명.** $U = \operatorname{span}_F[S]$라 하자. 빈 열의 생성은 $\{0_V\}$이므로 $0_V \in U$이다. $u, v \in U$이고 $\alpha \in F$라 하자. $S$의 원소의 유한 열 두 개의 생성에 각각 $u$와 $v$가 든다. 두 열을 이어 붙인 열의 생성은 두 열의 생성을 모두 포함하는 부분공간이므로(생성 (2)의 (i), (iii)) $u + v$와 $\alpha u$는 이 생성에 들고, 따라서 $U$에 든다. 곧 $U$는 부분공간이다. $s \in S$이면 길이 $1$인 열 $s$의 생성에 $s$가 들므로 $S \subseteq U$이다. $W$가 $S$를 포함하는 부분공간이면 생성 (2)의 (ii)에 의해 $U \subseteq W$이다.

$v \in U$라 하자. $v$가 생성에 드는 $S$의 원소의 유한 열의 길이 가운데 가장 작은 것을 $n$이라 하고([[well-ordering-principle|정렬 원리]]), 길이 $n$인 그런 열 $u_1, \dots, u_n$을 잡는다. 두 자리 $j < k$에서 $u_j = u_k$라 하자. $k$번째 항을 지운 길이 $n - 1$인 열에는 $u_1, \dots, u_n$의 값이 모두 나오므로, 생성 (2)의 (iii)에 의해 지운 열의 생성은 원래 열의 생성을 포함한다. 그러면 $v$가 더 짧은 열의 생성에 들어 $n$이 가장 작다는 데 어긋난다. 따라서 $u_1, \dots, u_n$은 서로 다르다.

**2의 증명.** *하나를 나머지로 풀기.* $b_1, \dots, b_n$이 벡터의 열이고 $\sum_{k=1}^{n} \alpha_k b_k = 0_V$이며 $\alpha_l \ne 0$이라 하자. $\gamma_l = 0$, $k \ne l$이면 $\gamma_k = -\alpha_l^{-1}\alpha_k$라 하면 $b_l = \sum_{k=1}^{n} \gamma_k b_k$이다. 실제로 $\delta_l = 1$, $k \ne l$이면 $\delta_k = 0$이라 할 때 모든 $k$에서 $\gamma_k = -\alpha_l^{-1}\alpha_k + \delta_k$이므로, 벡터 (4)의 (iii), (iv), (v)에 의해
$$
\begin{aligned}
\sum_{k=1}^{n} \gamma_k b_k &= -\alpha_l^{-1} \sum_{k=1}^{n} \alpha_k b_k \\
&\quad + \sum_{k=1}^{n} \delta_k b_k = b_l
\end{aligned}
$$
이다.

$B$가 (가)를 만족하고, $B$의 서로 다른 원소의 열 $b_1, \dots, b_n$이 일차종속이라 하자. $\sum_{k=1}^{n} \alpha_k b_k = 0_V$이고 $\alpha_l \ne 0$인 스칼라의 열과 $l$이 있다. 위의 $\gamma_k$에 대하여 $k \ne l$이면 $b_k \in B - \{b_l\}$이고 $\gamma_l b_l = 0_V$이므로, 항 $\gamma_k b_k$는 모두 부분공간 $\operatorname{span}_F[B - \{b_l\}]$에 든다. 따라서 그 합 $b_l$도 여기에 들어(생성 (1)의 (ii)) (가)에 어긋난다.

거꾸로 $B$의 서로 다른 원소의 유한 열이 모두 일차독립이고, 어떤 $b \in B$에서 $b \in \operatorname{span}_F[B - \{b\}]$라 하자. (1)에 의해 $B - \{b\}$의 서로 다른 원소의 열 $u_1, \dots, u_n$이 있어 $b \in \operatorname{span}_F(u_1, \dots, u_n)$이다. $u_1, \dots, u_n$과 덧붙인 열 $u_1, \dots, u_n, b$는 둘 다 $B$의 서로 다른 원소의 열이므로 일차독립이다. 이것은 생성 (4)의 (i)에 어긋난다.

**3의 증명.** $U = \operatorname{span}_F[B - \{b\}]$라 하자. $v - \alpha b \in U$인 $\alpha \in F$가 있는 $v \in V$ 전체의 집합을 $W$라 하자. $0_V - 0b = 0_V \in U$이므로 $0_V \in W$이다. $u - \alpha b \in U$, $v - \beta b \in U$이고 $\gamma \in F$이면
$$
\begin{aligned}
&(u + v) - (\alpha + \beta) b \\
&\quad = (u - \alpha b) + (v - \beta b) \in U, \\
&\gamma v - (\gamma\beta) b \\
&\quad = \gamma(v - \beta b) \in U
\end{aligned}
$$
이므로 $W$는 부분공간이다. $b - 1b = 0_V \in U$이고, $b' \in B - \{b\}$이면 $b' - 0b = b' \in U$이므로 $B \subseteq W$이다. (1)과 (나)에 의해 $W = V$이다. 곧 $v$마다 그런 $\alpha$가 있다.

$v - \alpha b \in U$이고 $v - \beta b \in U$이면 두 벡터의 차 $(\beta - \alpha) b$가 $U$에 든다. $\alpha \ne \beta$이면 $b = (\beta - \alpha)^{-1}\bigl((\beta - \alpha) b\bigr) \in U$가 되어 (가)에 어긋난다. 따라서 $\alpha = \beta$이다.

(i) 위의 두 줄과 $\alpha$가 하나뿐이라는 것에 의해 처음 두 등식이 성립한다. $b - 1b \in U$와 $b' - 0b \in U$에서 나머지 두 등식을 얻는다.

(ii) (i)의 처음 두 등식을 $n$에 대한 귀납법으로 거듭 쓰면 $\xi_b(v) = \sum_{k=1}^{n} \alpha_k\, \xi_b(b_k)$이다($n = 0$이면 $\xi_b(0_V) = \xi_b(0\, b) = 0$이다). $b = b_l$이면 $\xi_b(b_l) = 1$이고 $k \ne l$이면 $\xi_b(b_k) = 0$이므로 오른쪽은 $\alpha_l$이다. $b$가 열에 나오지 않으면 모든 항이 $0$이다.

**4의 증명.** $x \in V$에 대하여 $L_x = \operatorname{span}_F[V_{\sqsubset x}]$라 하자. (1)에 의해 $L_x$는 부분공간이다.

(가)를 (2)로 보인다. $b_1, \dots, b_n$이 $B$의 서로 다른 원소의 열이고 $\sum_{k=1}^{n} \alpha_k b_k = 0_V$이며 $\alpha_k \ne 0$인 $k$가 있다고 하자. $\alpha_k \ne 0$인 $b_k$ 전체의 집합은 공집합이 아닌 유한집합이므로 $\sqsubseteq$에 관한 최대 원소 $b_l$을 갖는다(거꾸로 된 순서에 [[well-ordered-set|정렬집합]]의 (7)의 (iii)을 쓴다). (2)의 증명의 첫 문단에 의해 $b_l = \sum_{k=1}^{n} \gamma_k b_k$이고, $k = l$이거나 $\alpha_k = 0$이면 $\gamma_k = 0$이다. 그 밖의 $k$에서는 $b_k \ne b_l$이고 $b_l$이 최대이므로 $b_k \sqsubset b_l$, 곧 $b_k \in L_{b_l}$이다. 따라서 모든 항이 $L_{b_l}$에 들고 $b_l \in L_{b_l}$이다. 이것은 $b_l \in B$에 어긋난다.

(나)를 보인다. $M = V - \operatorname{span}_F[B]$가 공집합이 아니라 하고 $x$를 $\sqsubseteq$에 관한 $M$의 최소 원소라 하자. $B \subseteq \operatorname{span}_F[B]$이므로 $x \notin B$이고, $B$의 정의에 의해 $x \in L_x$이다. $t \sqsubset x$이면 $t \notin M$이므로 $V_{\sqsubset x} \subseteq \operatorname{span}_F[B]$이다. 오른쪽은 부분공간이므로 (1)에 의해 $L_x \subseteq \operatorname{span}_F[B]$이고, $x \in \operatorname{span}_F[B]$가 되어 모순이다. 따라서 $\operatorname{span}_F[B] = V$이다.

**5의 증명.** [[rational-numbers-field|유리수체]]의 (1)에 의해 $\mathbb{Q}$는 실수의 덧셈과 곱셈을 제한한 연산으로 체이다. $(\mathbb{R}, +)$는 아벨군이고, 스칼라배의 조건 (i)–(iv)는 [[real-number-arithmetic|실수의 계산 법칙]]의 곱셈의 결합법칙, 분배법칙, $1$의 성질이다. 따라서 $\mathbb{R}$은 $\mathbb{Q}$ 위의 벡터공간이다.

(i) $V = \mathbb{R}$로 둔 (4)이다.

(ii) $B$가 하멜 기저이고 유한집합이라 하자. $B$의 원소를 겹치지 않게 늘어놓은 열을 $b_1, \dots, b_n$이라 하면, $B$의 원소로 된 유한 열의 생성은 모두 $\operatorname{span}_{\mathbb{Q}}(b_1, \dots, b_n)$에 포함되므로(생성 (2)의 (iii)) 이것이 $\mathbb{R}$과 같다. 곧 길이 $n$인 유리수의 열 $\alpha$에 $\sum_{k=1}^{n} \alpha_k b_k$를 대응시키는 함수는 $\mathbb{R}$로의 전사이다. $\mathbb{Q}$는 가산이므로([[rationals-are-countable|유리수 전체는 가산 무한 집합이다]]의 (5)) 길이 $n$인 유리수의 열 전체의 집합은 가산이고, 그 상 $\mathbb{R}$도 가산이다([[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (4)의 (iii), (2)의 (i)). 이것은 [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (4)에 어긋난다.

(iii) $f$가 덧셈을 지킨다는 것은 (3)의 (i)이고, 값은 $\mathbb{Q}$의 원소이다. (ii)에 의해 $b$와 다른 $b' \in B$가 있다. (3)의 (i)에 의해 $f(b) = 1$이고 $f(b') = 0$이다. $0 \in \operatorname{span}_{\mathbb{Q}}[B - \{b'\}]$이므로 (가)에 의해 $b' \ne 0$이다.

모든 $x$에서 $f(x) = cx$인 실수 $c$가 있다면 $0 = f(b') = cb'$에서 $c = 0$이고 $f(b) = 0$이 되어 모순이다.

$f$가 [[continuous-function|연속함수]]라 하자. $b$와 $b'$을 양 끝으로 하는 닫힌구간에 [[intermediate-value-theorem|사잇값 정리]]의 (1)과 (3)을 쓰면, $0 < y < 1$인 모든 실수 $y$에 대하여 $f(x) = y$인 $x$가 있다. [[open-and-closed-sets-of-reals|실수의 열린집합과 닫힌집합의 예]]의 (6)의 (i)에 의해 $0 < y < 1$인 무리수 $y$가 있으므로 $f$가 무리수를 값으로 갖게 되어, 값이 모두 유리수라는 데 어긋난다. 따라서 $f$는 연속함수가 아니다.
:::

## 예시와 반례

:::example[유한 차원에서]
$F$가 체이고 $n$이 자연수일 때, $F^n$에서 $k$번째 값만 $1$이고 나머지가 $0$인 벡터를 $e_k$라 합시다. $\{e_1, \dots, e_n\}$은 $F^n$의 하멜 기저이고, $e_k$의 좌표함수는 $x = (x_1, \dots, x_n)$에 $x_k$를 대응시킵니다. $V = \{0_V\}$이면 하멜 기저는 $\emptyset$입니다. $0_V$은 언제나 $\operatorname{span}_F[B - \{b\}]$에 들므로 하멜 기저의 원소가 될 수 없습니다.
:::

:::example[좌표함수의 값]
$B$가 $\mathbb{Q}$ 위의 벡터공간 $\mathbb{R}$의 하멜 기저이고 $b$, $b'$이 $B$의 서로 다른 원소라 합시다. $x = 3b - \frac{1}{2} b'$이면 $\xi_b(x) = 3$, $\xi_{b'}(x) = -\frac{1}{2}$이고 다른 원소의 좌표함수의 값은 $0$입니다. $f = \xi_b$는 유리수 $q$에서 $f(qb) = q$이고 $f(qb') = 0$입니다. $b$의 유리수배 위에서는 기울기가 $1/b$인 직선처럼 움직이고, $b'$의 유리수배 위에서는 늘 $0$입니다.
:::

:::counterexample[하멜 기저의 두 조건 가운데 하나만 만족하는 집합]
$\mathbb{R}$ 자신은 $\mathbb{Q}$ 위의 벡터공간 $\mathbb{R}$을 생성하지만 하멜 기저가 아닙니다. $1 = \frac{1}{2} \cdot 2$이므로 $1 \in \operatorname{span}_{\mathbb{Q}}[\mathbb{R} - \{1\}]$이 되어 (가)가 깨집니다. 거꾸로 $\{1\}$은 (가)를 만족하지만 $\operatorname{span}_{\mathbb{Q}}[\{1\}] = \mathbb{Q}$이므로 (나)가 깨집니다.
:::

:::counterexample[스칼라를 실수로 바꾸면]
$\mathbb{R}$을 체 $\mathbb{R}$ 위의 벡터공간으로 보면 $\{1\}$이 하멜 기저이고, 그 좌표함수는 $x$를 $x$로 보내는 연속함수입니다. (5)의 (iii)의 증명은 좌표함수의 값이 모두 유리수라는 것과 기저의 원소가 둘 이상이라는 것을 쓰는데, 여기서는 둘 다 성립하지 않습니다.
:::

## 역사와 맥락

브렌들레 등의 논문은 하멜 기저를 $\mathbb{Q}$ 위의 벡터공간 $\mathbb{R}$의 기저라는 뜻으로 씁니다. 이 논문에 따르면 핀쿠스와 프리크리는 하멜 기저가 있으면서 실수를 정렬할 수 없는 일이 가능한지를 물었고, 뒤에 코언–할페른–레비 모형에 하멜 기저가 있다는 것이 증명되어 가능하다는 답이 나왔습니다. 이 모형에서는 실수를 정렬할 수 없습니다. 이 문단은 문헌의 서술을 옮긴 것이고, 이 사이트에서 증명한 것이 아닙니다.

## 확인 질문

:::check[(4)의 증명에서 줄이 정렬되어 있다는 것은 어디에 쓰이는가?]
(나)에서 $\operatorname{span}_F[B]$에 들지 않는 벡터 가운데 가장 앞의 것을 잡을 때 쓰입니다. 최소 원소가 없으면 앞의 벡터가 모두 $\operatorname{span}_F[B]$에 든다는 말을 할 수 없습니다. (가)에서는 유한 개의 벡터 가운데 가장 뒤의 것만 잡으므로 전순서이기만 하면 됩니다.
:::

:::check[$f$가 연속이 아니라는 것을 보일 때 $B$에 원소가 둘 이상 있다는 것이 왜 필요한가?]
증명은 $f$가 서로 다른 두 유리수 $0$과 $1$을 값으로 갖는다는 데서 사잇값 정리를 씁니다. 다른 원소 $b'$이 $f(b') = 0$을 줍니다. 또 $b' \ne 0$이면서 $f(b') = 0$이라는 것이 $f(x) = cx$ 꼴을 막습니다.
:::
