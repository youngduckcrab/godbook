---
written_by: Claude
status: reviewed
sources:
  - ref: macdonald-modern-algebra
    loc: "Ideals and Quotient Rings 장, Ideals 절의 Ideal or No Deal 소절, 연습문제 'Modular Law'(exe-modular-law), source/main.ptx:11704–11713 — 문제 '모듈러 법칙과 그 가정'의 2와 같은 발상(출처는 환의 아이디얼 I, J, K 에서 J ⊆ I 이거나 K ⊆ I 이면 I ∩ (J + K) = I ∩ J + I ∩ K 를 보이게 한다. 이 문제는 가군의 부분가군에 쓰고, 가정이 없으면 깨지는 예를 더한다)"
added: 2026-12-08
---

:::exercise[ℤ³에서 두 원소가 생성한 부분가군]
$\mathbb{Z}$-가군 $\mathbb{Z}^3$에서 $N = \operatorname{span}_{\mathbb{Z}}\bigl((1, 2, 3), (0, 1, 4)\bigr)$이라 하자.

1. $N = \{(x, y, z) \in \mathbb{Z}^3 : z = 4y - 5x\}$임을 보여라.
2. $P = \operatorname{span}_{\mathbb{Z}}(e_1, e_3)$일 때 $N \cap P$를 $\mathbb{Z}v$ 꼴로 나타내라. 특히 $e_1 = (1, 0, 0)$은 $N$에 속하는가?
:::

:::solution
$\mathbb{Z}^3$은 [[module|가군]]의 (3)의 (ii)의 $\mathbb{Z}$-가군이므로 덧셈과 스칼라배는 성분마다 한다. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 정의에 의해 $N$은 정수 $a$, $b$에 대한 $a(1, 2, 3) + b(0, 1, 4)$ 전체이고, $P$는 정수 $x$, $z$에 대한 $xe_1 + ze_3 = (x, 0, z)$ 전체이다.

1. 오른쪽 집합을 $L$이라 하자.

   *$N \subseteq L$.* 정수 $a$, $b$에 대하여
   $$
   \begin{aligned}
   &a(1, 2, 3) + b(0, 1, 4) \\
   &\quad = (a,\ 2a + b,\ 3a + 4b)
   \end{aligned}
   $$
   이고 $4(2a + b) - 5a = 3a + 4b$이므로 이 원소는 $L$에 속한다.

   *$L \subseteq N$.* $(x, y, z) \in L$이면 $a = x$, $b = y - 2x$로 두어
   $$
   \begin{aligned}
   &a(1, 2, 3) + b(0, 1, 4) \\
   &\quad = (x,\ y,\ 3x + 4y - 8x) \\
   &\quad = (x,\ y,\ 4y - 5x) = (x, y, z)
   \end{aligned}
   $$
   이므로 $(x, y, z) \in N$이다.

2. 1에 의해 $(x, 0, z) \in N$인 것은 정확히 $z = -5x$일 때이다. 따라서
   $$
   \begin{aligned}
   N \cap P &= \{(x, 0, -5x) : x \in \mathbb{Z}\} \\
   &= \mathbb{Z}(1, 0, -5)
   \end{aligned}
   $$
   이다. $e_1 = (1, 0, 0)$은 $z = 0 \ne -5$이므로 $N$에 속하지 않는다.
:::

:::exercise[ℤ와 ℤₙ 위의 ℚ-가군 구조]
$\mathbb{Q}$는 [[rational-numbers-field|유리수체]]이다. 덧셈군 $(\mathbb{Z}, +)$ 위에도, $n \ge 2$인 정수 $n$에 대한 덧셈군 $(\mathbb{Z}_n, +)$ 위에도 $\mathbb{Q}$-가군 구조가 없음을 보여라.
:::

:::solution
유리수체의 (1)에 의해 $\mathbb{Q}$는 체이고, 따라서 단위원을 갖는 가환환이므로 [[module|가군]]의 정의를 쓸 수 있다. 어느 경우든 $\star : \mathbb{Q} \times G \to G$가 덧셈군 $(G, +)$ 위의 $\mathbb{Q}$-가군 구조라 하고 모순을 이끈다. 가군의 (1)의 (iv)에 의해 모든 정수 $q$와 $x \in G$에서 $(q \cdot 1) \star x = q \cdot x$이고, 유리수체의 (5)에 의해 $\mathbb{Q}$에서 $q \cdot 1 = q$이다. 따라서 $q \star x = q \cdot x$이다.

*$G = \mathbb{Z}$.* $y = \tfrac{1}{2} \star 1 \in \mathbb{Z}$로 두자. 스칼라배의 조건 (i)과 (iv)에 의해
$$
\begin{aligned}
2 \cdot y &= 2 \star \bigl(\tfrac{1}{2} \star 1\bigr) \\
&= \bigl(2 \cdot \tfrac{1}{2}\bigr) \star 1 = 1 \star 1 = 1
\end{aligned}
$$
이다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 군 $(\mathbb{Z}, +)$에서 $2 \cdot y$는 정수의 곱 $2y$이므로 $2y = 1$이다. 그런데 $y \ge 1$이면 $2y \ge 2$이고 $y \le 0$이면 $2y \le 0$이므로 $2y = 1$인 정수 $y$는 없다. 모순이다.

*$G = \mathbb{Z}_n$.* 가군과 벡터공간·아벨군의 (2)의 (iv)에 의해 모든 $[a] \in \mathbb{Z}_n$에서 $n \cdot [a] = [na]$이고, $n \mid na - 0$이므로 [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]의 (2)에 의해 $[na] = [0]$이다. 특히 $n \star [1] = n \cdot [1] = [0]$이다. $n \ne 0$이므로 $\tfrac{1}{n} \in \mathbb{Q}$이고, 조건 (iv), (i)과 가군의 (1)의 (i)에 의해
$$
\begin{aligned}
[1] = 1 \star [1] &= \bigl(\tfrac{1}{n} \cdot n\bigr) \star [1] \\
&= \tfrac{1}{n} \star (n \star [1]) \\
&= \tfrac{1}{n} \star [0] = [0]
\end{aligned}
$$
이다. 그런데 [[integers-modulo-n|법 n의 정수]]의 (1)에 의해 $n \ge 2$이면 $[0] \ne [1]$이다. 모순이다.
:::

:::exercise[모듈러 법칙과 그 가정]
$R$가 단위원을 갖는 가환환이고 $N$, $P$, $Q$가 $R$-가군 $M$의 부분가군이라 하자.

1. $(N \cap P) + (N \cap Q) \subseteq N \cap (P + Q)$임을 보여라.
2. $P \subseteq N$이면 $N \cap (P + Q) = P + (N \cap Q)$임을 보여라.
3. $\mathbb{Z}$-가군 $\mathbb{Z}^2$에서 $N = \mathbb{Z}(1, 1)$, $P = \mathbb{Z}(1, 0)$, $Q = \mathbb{Z}(0, 1)$이면 $N \cap (P + Q) \ne (N \cap P) + (N \cap Q)$이고 $N \cap (P + Q) \ne P + (N \cap Q)$임을 보여라.
:::

:::solution
[[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (i), (ii)에 의해 이 문제에 나오는 합과 교집합은 모두 $M$의 부분가군이다.

1. $N \cap P \subseteq N$이고, $N \cap P \subseteq P \subseteq P + Q$이므로 같은 항목의 (1)의 (i)에 의해 $N \cap P \subseteq N \cap (P + Q)$이다. 같은 이유로 $N \cap Q \subseteq N \cap (P + Q)$이다. (1)의 (ii)에 의해 $(N \cap P) + (N \cap Q) \subseteq N \cap (P + Q)$이다.

2. $P \subseteq N$이면 (1)의 (iii)에 의해 $N \cap P = P$이므로 1에서 $P + (N \cap Q) \subseteq N \cap (P + Q)$이다. 거꾸로 $x \in N \cap (P + Q)$이면 $x = y + z$인 $y \in P$, $z \in Q$가 있다. $y \in P \subseteq N$이고 $x \in N$이므로 [[submodule|부분가군]]의 (1)에 의해 $z = x + (-y) \in N$이다. 따라서 $z \in N \cap Q$이고 $x = y + z \in P + (N \cap Q)$이다.

3. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 정의에 의해 $N = \{(a, a) : a \in \mathbb{Z}\}$, $P = \{(a, 0) : a \in \mathbb{Z}\}$, $Q = \{(0, b) : b \in \mathbb{Z}\}$이다. 모든 $(a, b) \in \mathbb{Z}^2$는 $(a, 0) + (0, b)$이므로 $P + Q = \mathbb{Z}^2$이고, 따라서 $N \cap (P + Q) = N$이다.

   $(a, a) \in P$이면 $a = 0$이고, $(a, a) \in Q$이면 $a = 0$이므로 $N \cap P = N \cap Q = \{0\}$이다. 그러면 부분가군의 합과 교집합의 (1)의 (iii)에 의해 $(N \cap P) + (N \cap Q) = \{0\}$이고 $P + (N \cap Q) = P$이다. $(1, 1) \in N$이지만 $(1, 1)$은 $0$도 아니고 둘째 성분이 $0$이 아니므로 $P$에 속하지도 않는다. 따라서 $N$은 $\{0\}$과도 $P$와도 다르다. 이 예에서 $P \subseteq N$이 성립하지 않으므로 2와 어긋나지 않는다.
:::

:::exercise[서로소인 두 스칼라가 죽이는 원소]
$R$가 단위원을 갖는 가환환이고 $M$이 $R$-가군이라 하자. $c \in R$에 대하여 $N_c = \{x \in M : cx = 0_M\}$으로 쓴다. $s, t \in R$이고 $as + bt = 1$인 $a, b \in R$가 있다고 하자.

1. 모든 $c \in R$에서 $N_c$는 $M$의 부분가군임을 보여라.
2. $N_s \cap N_t = \{0_M\}$이고 $N_s + N_t = N_{st}$임을 보여라.
3. $\mathbb{Z}$-가군 $\mathbb{Z}_{20}$에서 $s = 4$, $t = 5$로 두어 $N_4 + N_5 = \mathbb{Z}_{20}$임을 보이고, $[1]$을 $N_4$의 원소와 $N_5$의 원소의 합으로 써라.
:::

:::solution
1. [[module|가군]]의 (1)의 (i)에 의해 $c0_M = 0_M$이므로 $0_M \in N_c$이고 $N_c \ne \emptyset$이다. $r \in R$이고 $x, y \in N_c$이면, 스칼라배의 조건 (iii), (i)과 가군의 (1)의 (v), (i)에 의해
   $$
   \begin{aligned}
   c(rx + y) &= c(rx) + cy \\
   &= r(cx) + cy \\
   &= r0_M + 0_M = 0_M
   \end{aligned}
   $$
   이므로 $rx + y \in N_c$이다. [[submodule|부분가군]]의 (1)에 의해 $N_c$는 부분가군이다.

2. *교집합.* $x \in N_s \cap N_t$이면 조건 (iv), (ii), (i)에 의해
   $$
   \begin{aligned}
   x = 1x &= (as + bt)x \\
   &= a(sx) + b(tx) \\
   &= a0_M + b0_M = 0_M
   \end{aligned}
   $$
   이다. 거꾸로 1에 의해 $0_M$은 $N_s \cap N_t$에 속한다.

   *$N_s + N_t \subseteq N_{st}$.* $x \in N_s$, $y \in N_t$이면 가군의 (1)의 (v)와 조건 (i)에 의해 $(st)x = t(sx) = 0_M$이고 $(st)y = s(ty) = 0_M$이므로 $(st)(x + y) = 0_M$이다. 곧 $N_s$와 $N_t$는 $N_{st}$에 포함되고, 1과 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (1)의 (ii)에 의해 $N_s + N_t \subseteq N_{st}$이다.

   *$N_{st} \subseteq N_s + N_t$.* $x \in N_{st}$이면 $x = (as + bt)x = (bt)x + (as)x$이다. $R$가 가환환이므로
   $$
   \begin{aligned}
   s\bigl((bt)x\bigr) &= b\bigl((st)x\bigr) = 0_M, \\
   t\bigl((as)x\bigr) &= a\bigl((st)x\bigr) = 0_M
   \end{aligned}
   $$
   이다. 따라서 $(bt)x \in N_s$, $(as)x \in N_t$이고 $x \in N_s + N_t$이다.

3. $4 \cdot (-1) + 5 \cdot 1 = 1$이므로 $a = -1$, $b = 1$로 2를 쓸 수 있다. [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)의 (iv)에 의해 $\mathbb{Z}$-가군 $\mathbb{Z}_{20}$에서 $n[k] = [nk]$이고, $20[k] = [20k] = [0]$이므로 $N_{20} = \mathbb{Z}_{20}$이다. 2에 의해 $N_4 + N_5 = N_{20} = \mathbb{Z}_{20}$이다.

   2의 증명대로 $[1] = (bt)[1] + (as)[1] = 5[1] + (-4)[1] = [5] + [-4]$이고, [[integers-modulo-n|법 n의 정수]]의 (4)에 의해 $[-4] = [16]$이다. 실제로 $4[5] = [20] = [0]$이므로 $[5] \in N_4$이고, $5[16] = [80] = [4 \cdot 20] = [0]$이므로 $[16] \in N_5$이다.
:::

:::exercise[ℚ의 유한생성 부분가군]
$\mathbb{Q}$를 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (2)로 $\mathbb{Z}$-가군으로 본다.

1. $\mathbb{Z}$-가군 $\mathbb{Q}$의 유한생성 부분가군은 모두 순환임을 보여라.
2. $\operatorname{span}_{\mathbb{Z}}\bigl(\tfrac{1}{6}, \tfrac{1}{10}, \tfrac{1}{15}\bigr) = \mathbb{Z}\tfrac{1}{30}$임을 보여라.
:::

:::solution
[[rational-numbers-field|유리수체]]의 (5)에 의해 $\mathbb{Z}$-가군 $\mathbb{Q}$의 스칼라배 $n \cdot x$는 유리수의 곱 $nx$이다.

1. $N = \operatorname{span}_{\mathbb{Z}}(q_1, \dots, q_n)$이라 하자. $n = 0$이면 [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 (2)의 (i), (ii)에 의해 $N = \{0\} = \mathbb{Z}0$이다.

   $n \ge 1$이라 하자. 유리수체의 (3)에 의해 모든 $k$에서 $dq_k$가 정수인 자연수 $d$가 있다. $N$의 원소 $x = \sum_{k=1}^{n} r_k q_k$에 대하여 $dx = \sum_{k=1}^{n} r_k (dq_k)$는 정수이다. [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 (3)의 (i)에 의해 $dN = \{dx : x \in N\}$은 $\mathbb{Q}$의 부분가군이고, 방금 본 것처럼 $dN \subseteq \mathbb{Z}$이다. [[submodule-examples|부분가군의 예]]의 (2)의 (iii)에 의해 $\mathbb{Z}$는 $\mathbb{Q}$의 부분가군이므로, [[submodule|부분가군]]의 (5)에 의해 $dN$은 $\mathbb{Z}$-가군 $\mathbb{Z}$의 부분가군이고, 부분가군의 (8)에 의해 $dN = e\mathbb{Z}$인 $0$ 이상의 정수 $e$가 있다.

   $N = \mathbb{Z}\tfrac{e}{d}$임을 보이자. $x \in N$이면 $dx \in e\mathbb{Z}$이므로 $dx = ek$인 정수 $k$가 있고, $d \ne 0$이므로 $x = k\tfrac{e}{d}$이다. 거꾸로 $e \in dN$이므로 $e = dy$인 $y \in N$이 있고 $y = \tfrac{e}{d}$이다. $N$은 부분가군이므로 모든 정수 $k$에서 $k\tfrac{e}{d} \in N$이다. 따라서 $N = \mathbb{Z}\tfrac{e}{d}$는 순환이다.

2. $\tfrac{1}{6} = 5 \cdot \tfrac{1}{30}$, $\tfrac{1}{10} = 3 \cdot \tfrac{1}{30}$, $\tfrac{1}{15} = 2 \cdot \tfrac{1}{30}$이므로 세 생성원은 모두 $\mathbb{Z}\tfrac{1}{30} = \operatorname{span}_{\mathbb{Z}}(\tfrac{1}{30})$에 속하고, 생성한 부분가군의 (3)의 (i)과 (2)의 (ii)에 의해 왼쪽은 오른쪽에 포함된다. 거꾸로
   $$\tfrac{1}{6} - 2 \cdot \tfrac{1}{15} = \tfrac{5 - 4}{30} = \tfrac{1}{30}$$
   이므로 $\tfrac{1}{30}$은 왼쪽에 속하고, 생성한 부분가군의 (2)의 (ii)에 의해 $\mathbb{Z}\tfrac{1}{30}$은 왼쪽에 포함된다.
:::

:::exercise[스칼라배와 교집합의 순서]
$R$가 단위원을 갖는 가환환이고 $N$, $P$가 $R$-가군 $M$의 부분가군이며 $r \in R$라 하자.

1. $r(N \cap P) \subseteq rN \cap rP$임을 보이고, $r$가 $R$의 가역원이면 등호가 성립함을 보여라.
2. $R = \mathbb{Z}_4$, $M = \mathbb{Z}_4^2$, $N = R([1], [0])$, $P = R([1], [2])$, $r = [2]$에서 $r(N \cap P) \ne rN \cap rP$임을 보여라.
:::

:::solution
$rN$은 [[sum-and-intersection-of-submodules|부분가군의 합과 교집합]]의 정의의 것이다.

1. $N \cap P \subseteq N$이므로 같은 항목의 (3)의 (i)에 의해 $r(N \cap P) \subseteq rN$이고, 같은 이유로 $r(N \cap P) \subseteq rP$이다. (1)의 (i)에 의해 $r(N \cap P) \subseteq rN \cap rP$이다. $r$가 가역원이면 (3)의 (ii)에 의해 $rN = N$, $rP = P$이고 (1)의 (i)에 의해 $N \cap P$는 부분가군이므로 $r(N \cap P) = N \cap P$이다. 따라서 두 쪽은 모두 $N \cap P$이다.

2. [[module|가군]]의 (3)의 (ii)에 의해 $M$의 연산은 성분마다 하고, [[integers-modulo-n|법 n의 정수]]의 (2)에 의해 $[a][b] = [ab]$이다. [[generated-submodule|생성한 부분가군과 유한생성 가군]]의 정의에 의해
   $$
   \begin{aligned}
   N &= \{([a], [0]) : a \in \mathbb{Z}\}, \\
   P &= \{([a], [2a]) : a \in \mathbb{Z}\}
   \end{aligned}
   $$
   이다. $([a], [0]) = ([b], [2b])$이면 $[a] = [b]$이고 $[2b] = [0]$이므로 $[2a] = [0]$이다. 법 $n$의 정수의 (1)의 목록 $[0], [1], [2], [3]$에서 $[2a]$는 차례로 $[0], [2], [0], [2]$이므로 $[a]$는 $[0]$이나 $[2]$이다. 거꾸로 $([2], [0]) = ([2], [4]) = [2]([1], [2])$는 $N$에도 $P$에도 속하므로 $N \cap P = \{([0], [0]),\ ([2], [0])\}$이다. 따라서
   $$
   \begin{aligned}
   &r(N \cap P) \\
   &\quad = \{([0], [0]),\ ([4], [0])\} \\
   &\quad = \{0\}
   \end{aligned}
   $$
   이다. 한편 $([2], [0]) = [2]([1], [0]) \in rN$이고 $([2], [0]) = [2]([1], [2]) \in rP$이다. 따라서 $([2], [0]) \in rN \cap rP$이고, 이것은 영원이 아니다(법 $n$의 정수의 (1)에 의해 $[2] \ne [0]$). 그러므로 $r(N \cap P) \ne rN \cap rP$이다.
:::
