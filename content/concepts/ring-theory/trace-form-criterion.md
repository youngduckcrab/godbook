---
title: 대각합 형식에 의한 반단순 판정
title_en: The Trace Form Criterion for Semisimplicity
aliases: [대각합 형식, 대수의 대각합 형식, 반단순 대수의 판별식 판정, 거듭제곱의 대각합과 멱영, trace form of an algebra, discriminant criterion for semisimple algebras]
kind: theorem
field: ring-theory
msc: ["16P10", "16N20", "15A15"]
level: undergrad
summary: 유한차원 대수에서 왼쪽 곱하기의 대각합으로 대칭 쌍선형 형식을 만들고, 기저에 대한 행렬식이 0이 아니면 대수가 반단순임을 보인다. 표수가 0이면 그 역도 성립하지만 양의 표수에서는 역이 거짓이다.
requires: [field, center-and-opposite-ring, minimal-polynomial-in-a-finite-dimensional-algebra, matrix-rings-over-division-rings, trace-of-linear-map-over-a-field, determinant-over-a-field, characteristic-of-a-ring, linear-maps-over-a-field, semisimple-module, direct-sum-of-left-modules, semisimple-ring, jacobson-radical, radical-of-a-finite-dimensional-algebra, quaternion]
proof: full
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "2.5절, Definition 2.9, Proposition 2.11, p.26; Definition 2.15, p.27; Corollary 3.6 다음의 Exercise, p.35"
    checked: original
    note: "근기가 가장 큰 멱영 아이디얼이고 근기가 0 인 유한차원 대수를 반단순이라 한다는 것이 이 항목의 바탕이다. p.35 의 Exercise 의 힌트는 제곱이 0 인 원소의 대각합이 모든 유한차원 표현에서 0 이라는 것을 쓰며, (3)의 (i)에서 제곱이 0 인 경우이다. 이 항목은 이런 사실을 왼쪽 곱하기에 써서 대각합 형식의 판정을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $A$가 유한차원 $k$-대수라 하자. $k$-대수에 관한 약속은 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (6)의 것이다. $a \in A$를 왼쪽에 곱하는 사상 $L_a \in L(A, A)$는 [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 것이고, $\operatorname{tr}$은 [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]이다. $\operatorname{Jac}(A)$는 [[jacobson-radical|제이컵슨 근기]]이다. $k$의 표수는 [[characteristic-of-a-ring|환의 표수]]의 것이다.

**대각합 형식.** $x, y \in A$에 대하여
$$
T(x, y) = \operatorname{tr} L_{xy} \in k
$$
로 정하고, 함수 $T : A \times A \to k$를 $A$의 **대각합 형식**(trace form)이라 한다. 모든 $y \in A$에서 $T(x, y) = 0$인 $x \in A$ 전체의 집합을 $A^{\perp}$로 쓴다. $n = \dim_k A$이고 $a_1, \dots, a_n$이 $A$의 기저일 때, $(i, j)$ 성분이 $T(a_i, a_j)$인 $n \times n$ 행렬의 [[determinant-over-a-field|행렬식]]을 $\delta(a_1, \dots, a_n)$으로 쓴다.

다음이 성립한다.

1. (모든 체에서)
   - (i) $T$는 각 변수에 대하여 $k$-선형이고 $T(x, y) = T(y, x)$이다. $x, y, z \in A$이면 $T(xy, z) = T(x, yz)$이다.
   - (ii) $\delta(a_1, \dots, a_n) \ne 0$인 것은 정확히 $A^{\perp} = \{0\}$일 때이다. 따라서 $\delta$가 $0$인지 아닌지는 기저에 상관없다.
   - (iii) $\operatorname{Jac}(A) \subseteq A^{\perp}$이다. 따라서 $\delta(a_1, \dots, a_n) \ne 0$이면 $A$는 [[semisimple-ring|반단순 대수]]이다.
2. (표수가 $0$일 때) $\operatorname{char} k = 0$이면 $\operatorname{Jac}(A) = A^{\perp}$이다. 따라서 $A$가 반단순 대수인 것은 정확히 $\delta(a_1, \dots, a_n) \ne 0$일 때이다.
3. (멱영사상과 대각합) $V$가 $k$ 위의 유한차원 벡터공간이고 $N \in L(V, V)$라 하자.
   - (i) $N^l = o$인 자연수 $l$이 있으면 모든 자연수 $m$에서 $\operatorname{tr} N^m = 0$이다.
   - (ii) $\operatorname{char} k = 0$이고 모든 자연수 $m$에서 $\operatorname{tr} N^m = 0$이면 $N^l = o$인 자연수 $l$이 있다.
4. (양의 표수에서는 역이 거짓이다) $p$가 소수이고 $\operatorname{char} k = p$이면, $A = M_{p \times p}(k)$는 반단순 대수이지만 모든 $x, y \in A$에서 $T(x, y) = 0$이다.
:::

:::english
Let $k$ be a field and $A$ a finite-dimensional $k$-algebra. The conventions on $k$-algebras are those of (6) of the entry on the center and the opposite ring. The map $L_a \in L(A, A)$ of multiplication by $a \in A$ on the left is that of the entry on elements of finite-dimensional algebras and minimal polynomials, and $\operatorname{tr}$ is the trace of a linear map over a field. $\operatorname{Jac}(A)$ is the Jacobson radical. The characteristic of $k$ is that of the entry on the characteristic of a ring.

**The trace form.** For $x, y \in A$ put
$$
T(x, y) = \operatorname{tr} L_{xy} \in k,
$$
and call the function $T : A \times A \to k$ the **trace form** of $A$. The set of all $x \in A$ with $T(x, y) = 0$ for every $y \in A$ is written $A^{\perp}$. When $n = \dim_k A$ and $a_1, \dots, a_n$ is a basis of $A$, the determinant of the $n \times n$ matrix whose $(i, j)$ entry is $T(a_i, a_j)$ is written $\delta(a_1, \dots, a_n)$.

The following hold.

1. (Over every field)
   - (i) $T$ is $k$-linear in each variable and $T(x, y) = T(y, x)$. If $x, y, z \in A$, then $T(xy, z) = T(x, yz)$.
   - (ii) $\delta(a_1, \dots, a_n) \ne 0$ exactly when $A^{\perp} = \{0\}$. Hence whether $\delta$ is $0$ does not depend on the basis.
   - (iii) $\operatorname{Jac}(A) \subseteq A^{\perp}$. Hence if $\delta(a_1, \dots, a_n) \ne 0$, then $A$ is a semisimple algebra.
2. (Characteristic $0$) If $\operatorname{char} k = 0$, then $\operatorname{Jac}(A) = A^{\perp}$. Hence $A$ is a semisimple algebra exactly when $\delta(a_1, \dots, a_n) \ne 0$.
3. (Nilpotent maps and traces) Let $V$ be a finite-dimensional vector space over $k$ and $N \in L(V, V)$.
   - (i) If $N^l = o$ for some natural number $l$, then $\operatorname{tr} N^m = 0$ for every natural number $m$.
   - (ii) If $\operatorname{char} k = 0$ and $\operatorname{tr} N^m = 0$ for every natural number $m$, then $N^l = o$ for some natural number $l$.
4. (The converse fails in positive characteristic) If $p$ is a prime and $\operatorname{char} k = p$, then $A = M_{p \times p}(k)$ is a semisimple algebra, but $T(x, y) = 0$ for all $x, y \in A$.
:::

## 직관

근기를 정의대로 구하려면 모든 $r$에서 $1 - rx$의 왼쪽 역원을 찾아야 합니다. 이 항목은 행렬식 하나로 반단순인지 알아보는 방법을 줍니다. 근기의 원소 $x$에서는 모든 $xy$가 멱영이고, 멱영사상의 대각합은 $0$입니다. 그래서 근기의 원소는 $T$로 보면 모든 원소와 수직입니다. $T$에 대하여 모든 원소와 수직인 것이 $0$뿐이면 근기도 $\{0\}$입니다.

거꾸로 가려면 대각합에서 멱영이라는 것을 알아내야 합니다. $N$의 거듭제곱의 대각합이 모두 $0$이면 $N$은 멱영일까요? 표수가 $0$이면 그렇습니다. 표수가 $p$이면 $p$차원 공간의 항등함수의 대각합이 $p \cdot 1 = 0$이므로 그렇지 않습니다. (4)는 이것이 대수에서도 실제로 문제가 된다는 것을 보여 줍니다.

같은 이름의 형식이 다른 곳에도 있습니다. [[invariant-forms-and-the-killing-form|리 대수의 표현의 대각합 형식]]과 [[trace-form-of-a-finite-field|유한체의 대각합 형식]]입니다. 모두 곱을 선형사상으로 바꾸어 대각합을 취한다는 점이 같습니다.

## 증명

:::idea
멱영사상 $N$의 대각합은 상 $\operatorname{Ran} N$ 위에서 센 대각합과 같고, 상은 더 작은 공간이다. 표수 $0$에서의 역은, $N$이 전단사로 작용하는 부분을 떼어 내고 그 부분에서 최소다항식의 상수항을 본다.
:::

:::hint
(3)의 (i)에서 $\operatorname{Ran} P = \operatorname{Ran} N$인 멱등 사상 $P$를 잡으면 $P \circ N = N$이다. $\operatorname{tr}(P \circ N) = \operatorname{tr}(N \circ P)$를 쓴다.
:::

:::hint
(2)에서 $x \in A^{\perp}$이고 $z = xy$이면 $z^m = x(yz^{m-1})$이다.
:::

:::proof
**3의 증명.** (i) $N^l = o$이면 $(N^m)^l = o$이므로 $m = 1$인 경우만 보이면 된다. $\dim_k V$에 대한 귀납법을 쓴다. $\dim_k V = 0$이면 $\operatorname{tr} N = 0$이다. $\dim_k V \ge 1$이라 하고 $W = \operatorname{Ran} N$이라 하자. $N$이 단사이면 $N^l = o$도 단사가 되어 모순이므로 $N$은 단사가 아니고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $W \ne V$이다. 따라서 $\dim_k W < \dim_k V$이다. [[semisimple-module|반단순가군]]의 (5)와 (2)에 의해 $W$는 $V$에서 여가군을 갖고, [[direct-sum-of-left-modules|왼쪽 가군의 유한 직합]]의 (3)에 의해 $P \circ P = P$, $\operatorname{Ran} P = W$인 $P \in L(V, V)$가 있다. $W$의 원소는 $P$로 움직이지 않으므로 $P \circ N = N$이다. [[trace-of-linear-map-over-a-field|체 위의 선형사상의 대각합]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{tr} N &= \operatorname{tr}(P \circ N) \\
&= \operatorname{tr}(N \circ P)
\end{aligned}
$$
이다. $N \circ P$는 $W$를 $W$로 보내고 거기서 $N$과 같으며, $\operatorname{Ker} P$에서는 $0$이다. 같은 항목의 (6)의 (i)과 (5)의 (i)에 의해 $\operatorname{tr}(N \circ P) = \operatorname{tr}(N|_W)$이다. $(N|_W)^l = o$이므로 귀납법의 가정에 의해 이 값은 $0$이다.

(ii) $\dim_k \operatorname{Ker} N^i$($i \ge 1$)는 $\dim_k V$ 이하이므로 이 값이 가장 큰 $i = l$을 잡는다. $\operatorname{Ker} N^l \subseteq \operatorname{Ker} N^{2l}$이고 차원이 같으므로 두 공간은 같다. $U = \operatorname{Ker} N^l$, $W = \operatorname{Ran} N^l$이라 하자. 둘은 $N$-불변이다. $N^lv \in U$이면 $N^{2l}v = 0$이므로 $v \in U$이고 $N^lv = 0$이다. 곧 $U \cap W = \{0\}$이다. 따라서 $N^l$을 $W$로 제한한 것은 단사이고, $W$의 차원이 유한하므로 $W$에서 $W$로의 전단사이다. $v \in V$이면 $N^lv = N^lw$인 $w \in W$가 있고 $v - w \in U$이다. 곧 $V = U + W$이다.

자연수 $m$에 대하여 $(N|_U)^m$의 대각합은 (i)에 의해 $0$이므로, 대각합 항목의 (5)의 (i)에 의해 $\operatorname{tr} (N|_W)^m = \operatorname{tr} N^m = 0$이다. $W \ne \{0\}$이라 가정하고 $B = N|_W$라 하자. $\operatorname{Ker} B \subseteq U \cap W = \{0\}$이므로 $B$는 유한차원 $k$-대수 $L(W, W)$의 가역원이다. [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (4)의 (i)에 의해 $B$의 최소다항식 $c_0 + c_1X + \cdots + c_sX^s$에서 $c_0 \ne 0$이다. $c_0i_W + c_1B + \cdots + c_sB^s = o$의 대각합을 취하면 대각합 항목의 (3)의 (iii)에 의해
$$
c_0\bigl((\dim_k W) \cdot 1\bigr) = 0
$$
이다. $\operatorname{char} k = 0$이고 $\dim_k W \ge 1$이므로 이것은 $c_0 \ne 0$과 모순이다. 따라서 $W = \{0\}$이고 $N^l = o$이다.

**1의 증명.** (i) $L_{xy} = L_x \circ L_y$이므로 대각합의 선형성과 $\operatorname{tr}(L_x \circ L_y) = \operatorname{tr}(L_y \circ L_x)$에서 앞의 문장이 나온다. $(xy)z = x(yz)$이므로 뒤의 문장이 나온다.

(ii) $x = \sum_{j=1}^{n} x_ja_j$라 하고 $G$를 $(i, j)$ 성분이 $T(a_i, a_j)$인 행렬이라 하자. $x \in A^{\perp}$인 것은 모든 $i$에서 $T(a_i, x) = \sum_{j=1}^{n} T(a_i, a_j)x_j = 0$이라는 것, 곧 성분이 $x_1, \dots, x_n$인 열을 $G$에 곱하면 $0$이라는 것이다. [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)에 의해 $0$이 아닌 이런 열이 있는 것은 정확히 $\det G = 0$일 때이다.

(iii) $x \in \operatorname{Jac}(A)$, $y \in A$라 하자. $xy \in \operatorname{Jac}(A)$이므로 [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (1)의 (ii)에 의해 $(xy)^l = 0$인 자연수 $l$이 있다. $(L_{xy})^l = L_{(xy)^l} = o$이므로 (3)의 (i)에 의해 $T(x, y) = 0$이다. 둘째 문장은 (ii)와 유한차원 대수의 근기의 (3)에서 나온다.

**2의 증명.** $x \in A^{\perp}$, $y \in A$라 하고 $z = xy$라 하자. 자연수 $m$에 대하여 $z^m = x(yz^{m-1})$이므로
$$
\operatorname{tr} (L_z)^m = \operatorname{tr} L_{z^m} = T(x, yz^{m-1}) = 0
$$
이다. (3)의 (ii)에 의해 $(L_z)^l = o$인 $l$이 있고 $z^l = (L_z)^l(1) = 0$이다. 곧 오른쪽 아이디얼 $xA = \{xy : y \in A\}$의 모든 원소가 멱영이므로 유한차원 대수의 근기의 (1)의 (ii)에 의해 $x \in xA \subseteq \operatorname{Jac}(A)$이다. (1)의 (iii)과 합하면 등식이 나온다. 둘째 문장은 (1)의 (ii)와 유한차원 대수의 근기의 (3)에서 나온다.

**4의 증명.** [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)의 (iii)에 의해 $A$는 반단순환이다. $C \in A$의 $(i, j)$ 성분을 $c_{i,j}$라 하면 $CE_{i,j} = \sum_{l=1}^{p} c_{l,i}E_{l,j}$이다. 기저 $E_{i,j}$에 관한 $L_C$의 행렬에서 $E_{i,j}$ 자리의 대각성분은 $c_{i,i}$이다. 따라서 $\operatorname{tr} L_C = \sum_{j=1}^{p}\sum_{i=1}^{p} c_{i,i} = p \cdot \sum_{i=1}^{p} c_{i,i} = 0$이다.
:::

## 예시와 반례

:::example[$\mathbf{H}$와 $\mathbb{Q}$ 위의 이차 대수]
[[quaternion|사원수]]의 환 $\mathbf{H}$의 기저 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$에서 $\operatorname{tr} L_{\mathbf{1}} = 4$이고 나머지 셋의 대각합은 $0$입니다. $\mathbf{i}\mathbf{i} = \mathbf{j}\mathbf{j} = \mathbf{k}\mathbf{k} = -\mathbf{1}$이므로 행렬은 대각성분이 $4, -4, -4, -4$인 대각행렬이고 $\delta = -256 \ne 0$입니다.

$A = \mathbb{Q}[X]/(X^2 - c)\mathbb{Q}[X]$이고 $c \in \mathbb{Q}$라 합시다. $X$의 잉여류를 $t$로 쓰면 기저 $1, t$에서 $\operatorname{tr} L_1 = 2$, $\operatorname{tr} L_t = 0$, $\operatorname{tr} L_{t^2} = 2c$이므로 $\delta(1, t) = 4c$입니다. 따라서 $A$가 반단순인 것은 $c \ne 0$일 때입니다. $c = 0$이면 $t$가 $0$이 아닌 멱영인 원소입니다.
:::

:::counterexample[양의 표수에서는 거듭제곱의 대각합이 모두 $0$이어도 멱영이 아닐 수 있다]
$\operatorname{char} k = p$이고 $V = k^p$이면 항등함수의 모든 거듭제곱의 대각합은 $p \cdot 1 = 0$입니다. 그러나 항등함수는 멱영이 아닙니다. (3)의 (ii)에서 표수가 $0$이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\delta$의 값은 기저를 바꾸면 어떻게 바뀌는가?]
$b_j = \sum_{i=1}^{n} q_{i,j}a_i$이고 $Q$가 $(i, j)$ 성분이 $q_{i,j}$인 행렬이면, $b_1, \dots, b_n$으로 만든 행렬은 $Q^TGQ$입니다. 따라서 $\delta(b_1, \dots, b_n) = (\det Q)^2\,\delta(a_1, \dots, a_n)$입니다. $\det Q \ne 0$이므로 값은 달라져도 $0$인지 아닌지는 같습니다.
:::

:::check[$\operatorname{char} k = 0$일 때 $M_{n \times n}(k)$의 대각합 형식은 무엇인가?]
(4)의 계산에서 $\operatorname{tr} L_C$는 $C$의 대각성분의 합을 $n$배한 것입니다. 따라서 $T(X, Y)$는 행렬 $XY$의 대각합의 $n$배입니다. $T(E_{i,j}, E_{j,i}) = n \ne 0$이므로 $X \ne O$이면 $T(X, Y) \ne 0$인 $Y$가 있습니다.
:::
