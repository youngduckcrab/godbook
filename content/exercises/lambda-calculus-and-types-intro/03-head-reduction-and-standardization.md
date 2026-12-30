---
written_by: Claude
status: reviewed
sources:
  - ref: selinger-lambda-calculus
    loc: "연습문제 19 (a), p.37 — 문제 '모양이 비슷한 세 항'과 같은 발상(λ(v_0v_0) 의 몸통에 𝖨 를 끼워 넣은 항을 적용해 축약을 따라간다)"
added: 2026-12-30
---

:::exercise[머리 축약과 가장 왼쪽 축약을 끝까지]
$P = \lambda(v_0v_3)$, $N = \lambda v_1$이라 하고 $M = \mathsf{S}P\,\mathsf{I}N$을 생각하자.

1. $M$의 머리 축약을 멈출 때까지 적어라. 몇 걸음인가?
2. $M$의 가장 왼쪽 축약을 베타 정규형에 닿을 때까지 적어라. 몇 걸음인가?
3. $M$의 베타 정규형은 $v_0N$이다. [[standardization-theorem|표준화 정리]]의 (2)가 이 목표에 대하여 말하는 $A_1$은 무엇인가?
:::

:::solution
**1.** [[head-reduction-of-lambda-terms|머리 축약]]의 (6)에 의해 $\mathsf{S}P\,\mathsf{I}N \to_{\mathrm h}^3 PN(\mathsf{I}N)$이다. $PN \to_{\mathrm h} (v_0v_3)[N] = Nv_2$이고 $Nv_2 \to_{\mathrm h} v_1[v_2] = v_0$이므로, 머리 축약의 (3)에 의해
$$
\begin{aligned}
\mathsf{S}P\,\mathsf{I}N &\to_{\mathrm h}^3 PN(\mathsf{I}N) \\
&\to_{\mathrm h} Nv_2(\mathsf{I}N) \\
&\to_{\mathrm h} v_0(\mathsf{I}N)
\end{aligned}
$$
이다. 마지막 항은 머리가 변수이므로 머리 축약의 (2)에 의해 나가는 걸음이 없다. 모두 다섯 걸음이다.

**2.** [[leftmost-reduction-theorem|가장 왼쪽 축약 정리]]의 (2)에 의해 1의 다섯 걸음은 가장 왼쪽 축약의 걸음이다. $v_0$은 추상화가 아닌 베타 정규형이므로 그 (1)에 의해 다음 걸음은 인수에서 일어나고, $\mathsf{I}N \to_\ell N$이므로 $v_0(\mathsf{I}N) \to_\ell v_0N$이다. $N = \lambda v_1$은 베타 정규형이므로 $v_0N$도 [[beta-normal-form|베타 정규형]]의 (2)에 의해 베타 정규형이다. 모두 여섯 걸음이고, 가장 왼쪽 축약 정리의 (4)에 의해 다른 걸음 수로는 닿지 않는다.

**3.** $M \twoheadrightarrow_\beta v_0N$이므로 $M \twoheadrightarrow_{\mathrm h} v_0A_1$이고 $A_1 \twoheadrightarrow_\beta N$인 $A_1$이 있다. 1에서 지나는 항 가운데 머리가 $v_0$인 것은 마지막 항뿐이므로 $A_1 = \mathsf{I}N$이다. 실제로 $\mathsf{I}N \to_\beta N$이다.
:::

:::exercise[인수마다의 걸음 수를 더하기]
$a$가 원자 항이고, $1 \le i \le k$인 $i$마다 $N_i \to_\ell^{n_i} L_i$이고 $L_i$가 베타 정규형이라 하자.

1. $aN_1 \cdots N_k \to_\ell^{n_1 + \cdots + n_k} aL_1 \cdots L_k$임을 보여라. $k = 0$이면 걸음 수는 $0$이다.
2. $E_0, E_1, \dots$가 [[reduction-order-and-normal-forms|축약의 순서와 정규형의 예]]의 항일 때, $v_0E_0E_1 \cdots E_n$의 가장 왼쪽 축약은 몇 걸음에 베타 정규형에 닿는가?
:::

:::solution
[[leftmost-reduction-theorem|가장 왼쪽 축약 정리]]의 진술을 "왼쪽의 (1)"처럼 인용한다.

**1.** $k$에 대한 귀납법을 쓴다. $k = 0$이면 두 항이 모두 $a$이다. $k$에서 성립한다고 하고 $Q = aN_1 \cdots N_k$, $L = aL_1 \cdots L_k$, $m = n_1 + \cdots + n_k$라 하면 $Q \to_\ell^m L$이다.

이 열에 나오는 항은 모두 $Q \twoheadrightarrow_\beta Q'$인 $Q'$이므로 [[beta-reduction|베타 축약]]의 (3)에 의해 $aN_1' \cdots N_k'$의 꼴이고, 원자 항이거나 적용이므로 추상화가 아니다. 또 $Q' \to_\ell Q''$이면 왼쪽의 (2)에 의해 $Q'$은 베타 정규형이 아니다. 따라서 왼쪽의 (1)의 둘째 경우를 걸음마다 써서 $QN_{k+1} \to_\ell^m LN_{k+1}$이다.

$L_1, \dots, L_k$가 베타 정규형이므로 [[beta-normal-form|베타 정규형]]의 (2)에 의해 $L$은 추상화가 아닌 베타 정규형이다. 왼쪽의 (1)의 셋째 경우를 걸음마다 써서 $LN_{k+1} \to_\ell^{n_{k+1}} LL_{k+1}$이다. 두 열을 이으면 $k + 1$에서의 주장이다.

**2.** 축약의 순서와 정규형의 예의 (2)에 의해 $E_i \to_\ell^{p_i} \mathsf{I}$이고 $p_0 = 1$, $p_{i+1} = 2p_i + 2$이다. $p_i = 3 \cdot 2^i - 2$이다. $i = 0$이면 $1$이고, $i$에서 성립하면 $2(3 \cdot 2^i - 2) + 2 = 3 \cdot 2^{i+1} - 2$이기 때문이다. 1에 의해 걸음 수는
$$
\begin{aligned}
\sum_{i=0}^n p_i &= 3(2^{n+1} - 1) - 2(n + 1) \\
&= 6 \cdot 2^n - 2n - 5
\end{aligned}
$$
이다. 닿는 항 $v_0\mathsf{I} \cdots \mathsf{I}$는 베타 정규형이므로 왼쪽의 (4)에 의해 걸음 수는 이것 하나이다. $n = 0, 1, 2$이면 $1$, $5$, $15$이고, 이것은 $1$, $1 + 4$, $1 + 4 + 10$이다.
:::

:::exercise[모양이 비슷한 세 항]
$$
\begin{gathered}
B = \lambda(v_0\mathsf{I}v_0), \quad C = \lambda(v_0v_0\mathsf{I}), \\
X = \lambda(v_0(v_0v_0))
\end{gathered}
$$
로 둔다. $BB$, $CC$, $XX$ 가운데 베타 정규형을 갖는 것을 모두 골라라. 갖는 것은 베타 정규형을 구하고, 갖지 않는 것은 까닭을 보여라.
:::

:::solution
$BB$만 갖는다. [[head-reduction-of-lambda-terms|머리 축약]]의 진술을 "머리의 (3)"처럼 인용한다. $\mathsf{I}$는 닫힌 항이므로 대입으로 바뀌지 않는다.

**$BB$.** 머리의 (1), (3), (6)에 의해
$$
\begin{aligned}
BB &\to_{\mathrm h} B\,\mathsf{I}B \to_{\mathrm h} \mathsf{I}\mathsf{I}\mathsf{I}B \\
&\to_{\mathrm h} \mathsf{I}\mathsf{I}B \to_{\mathrm h} \mathsf{I}B \to_{\mathrm h} B
\end{aligned}
$$
이다. $v_0\mathsf{I}v_0$은 머리가 변수이고 인수가 베타 정규형이므로 [[beta-normal-form|베타 정규형]]의 (2)에 의해 $B$는 베타 정규형이다. 따라서 $BB$의 베타 정규형은 $B$이다.

**$CC$.** $CC \to_{\mathrm h} (v_0v_0\mathsf{I})[C] = CC\,\mathsf{I}$이다. $a_t$를 $CC$에 $\mathsf{I}$를 $t$개 덧붙인 항이라 하면 머리의 (3)에 의해 $a_t \to_{\mathrm h} a_{t+1}$이다. 머리의 (4)의 (iv)에 의해 모든 $n$에서 $CC$에서 시작하는 길이 $n$인 머리 축약의 열이 있고, [[standardization-theorem|표준화 정리]]의 (4)에 의해 $CC$는 베타 정규형을 갖지 않는다.

**$XX$.** $U = XX$로 둔다. $XX \to_{\mathrm h} X(XX) = XU$이고 $XU \to_{\mathrm h} U(UU)$이므로 $U \to_{\mathrm h}^2 U(UU)$이다. $a_t$를 $U$에 $UU$를 $t$개 덧붙인 항이라 하면 머리의 (3)에 의해
$$
\begin{aligned}
a_t &= U(UU) \cdots (UU) \\
&\to_{\mathrm h}^2 U(UU)(UU) \cdots (UU) \\
&= a_{t+1}
\end{aligned}
$$
이다. $a_0 = U$이므로 $CC$에서와 같은 까닭으로 $XX$는 베타 정규형을 갖지 않는다.

세 항은 모두 베타 정규형을 자기 자신에 적용한 것이다. $BB$에서는 두 걸음 만에 $\mathsf{I}$가 머리 자리에 와서 복사가 끝나지만, $CC$와 $XX$에서는 처음의 항이 다시 머리 자리에 온다.
:::

:::exercise[𝖨 와 베타 동치인 항]
1. $M =_\beta \mathsf{I}$이면 모든 항 $N$에서 $MN \twoheadrightarrow_{\mathrm h} N$임을 보여라.
2. $M =_\beta \mathsf{K}$이면 모든 항 $N$, $P$에서 $MNP \twoheadrightarrow_{\mathrm h} N$임을 보여라.
3. 베타 동치 $MN =_\beta N$만 알 때는 $MN \twoheadrightarrow_{\mathrm h} N$이라고 할 수 없음을 예로 보여라.
:::

:::solution
[[standardization-theorem|표준화 정리]]의 진술을 "표준화의 (1)", [[head-reduction-of-lambda-terms|머리 축약]]의 진술을 "머리의 (3)"처럼 인용한다.

**1.** $\mathsf{I} = \lambda v_0$은 베타 정규형이므로 [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $M \twoheadrightarrow_\beta \lambda v_0$이다. 표준화의 (1)에 의해 $M \twoheadrightarrow_{\mathrm h} \lambda A$이고 $A \twoheadrightarrow_\beta v_0$인 $A$가 있고, 표준화의 (2)에 의해 $A \twoheadrightarrow_{\mathrm h} v_0$이다. 머리의 (3)과 (1)에 의해
$$
\begin{aligned}
MN &\twoheadrightarrow_{\mathrm h} (\lambda A)N \to_{\mathrm h} A[N] \\
&\twoheadrightarrow_{\mathrm h} v_0[N] = N
\end{aligned}
$$
이다.

**2.** 같은 방법으로 $M \twoheadrightarrow_\beta \lambda\lambda v_1$이다. 표준화의 (1)을 두 번 쓰면
$$
\begin{gathered}
M \twoheadrightarrow_{\mathrm h} \lambda A, \quad A \twoheadrightarrow_\beta \lambda v_1, \\
A \twoheadrightarrow_{\mathrm h} \lambda A', \quad A' \twoheadrightarrow_\beta v_1
\end{gathered}
$$
인 $A$, $A'$이 있고, 표준화의 (2)에 의해 $A' \twoheadrightarrow_{\mathrm h} v_1$이다. $A \twoheadrightarrow_{\mathrm h} \lambda A'$이고 $\lambda A'$은 추상화이므로, 머리의 (3)에 의해 $\sigma = N \cdot v$로 쓸 때
$$
\begin{aligned}
MNP &\twoheadrightarrow_{\mathrm h} (\lambda A)NP \to_{\mathrm h} A[N]P \\
&\twoheadrightarrow_{\mathrm h} (\lambda A')[N]P \\
&= \bigl(\lambda \operatorname{sub}_{\sigma{\uparrow}}(A')\bigr)P \\
&\to_{\mathrm h} \operatorname{sub}_{\sigma{\uparrow}}(A')[P]
\end{aligned}
$$
이다. $A' \twoheadrightarrow_{\mathrm h} v_1$에 머리의 (3)을 두 번 쓰면 마지막 항은 $\sigma{\uparrow}(1)[P] = \operatorname{ren}_{\mathsf{s}}(N)[P]$로 가고, 이것은 [[composition-of-substitutions|대입의 합성]]의 (7)에 의해 $N$이다.

**3.** $M = \lambda v_1$, $N = \mathsf{I}v_0$으로 둔다. $MN \to_\beta v_1[N] = v_0$이고 $N \to_\beta v_0$이므로 $MN =_\beta N$이다. 그러나 $MN \to_{\mathrm h} v_0$이고 $v_0$에서 나가는 걸음은 없으므로, 머리의 (2)에 의해 $MN$에서 머리 축약으로 닿는 항은 $MN$과 $v_0$뿐이다. $N = \mathsf{I}v_0$은 이 둘 가운데 어느 것도 아니다.
:::

:::exercise[정규형이 없는 항들을 구별하기]
$\lambda^0M = M$, $\lambda^{m+1}M = \lambda(\lambda^mM)$으로 쓴다.

1. 모든 $m$에서 $\lambda^m\boldsymbol{\Omega}$가 베타 정규형을 갖지 않음을 보여라.
2. $m \ne n$이면 $\lambda^m\boldsymbol{\Omega}$와 $\lambda^n\boldsymbol{\Omega}$가 베타 동치가 아님을 보여라.
:::

:::solution
**1.** $m$에 대한 귀납법을 쓴다. $m = 0$이면 [[beta-normal-form|베타 정규형]]의 (5)이고, $m$에서 성립하면 그 (4)에 의해 $\lambda(\lambda^m\boldsymbol{\Omega})$도 베타 정규형을 갖지 않는다.

**2.** $m < n$이라 하고 두 항이 베타 동치라 하자. [[church-rosser-theorem|처치–로서 정리]]의 (4)를 $m$번 써서 $\lambda$를 벗기면 $\boldsymbol{\Omega} =_\beta \lambda^{n-m}\boldsymbol{\Omega}$이다. $n - m \ge 1$이므로 오른쪽은 추상화이다.

[[head-reduction-of-lambda-terms|머리 축약]]의 (6)에 의해 $\boldsymbol{\Omega} \to_{\mathrm h} \boldsymbol{\Omega}$이므로 모든 $k$에서 $\boldsymbol{\Omega} \to_{\mathrm h}^k \boldsymbol{\Omega}$이다. [[standardization-theorem|표준화 정리]]의 (4)에 의해 $\boldsymbol{\Omega}$는 어떤 추상화와도 베타 동치가 아니므로 모순이다.

따라서 베타 정규형을 갖지 않는 항들도 서로 베타 동치가 아닌 것이 끝없이 많다. 정규형을 견주는 방법은 여기서 쓸 수 없고, 머리 축약이 멈추는지가 그 일을 대신한다.
:::

:::exercise[적용이 정규형을 가지면 왼쪽은]
"멈춘 꼴"은 [[standardization-theorem|표준화 정리]]의 (4)의 것이다. $M$, $N$은 항이다.

1. $MN$이 베타 정규형을 가지면 $M \twoheadrightarrow_{\mathrm h} P$인 멈춘 꼴의 항 $P$가 있음을 보여라.
2. $\sigma$가 대입이고 $\operatorname{sub}_\sigma(M)$이 베타 정규형을 가지면 같은 결론이 성립함을 보여라.
3. $MN$이 베타 정규형을 가지면 $M$도 베타 정규형을 갖는가?
4. 1의 역은 성립하는가? 곧 $M$이 멈춘 꼴이고 $N$이 베타 정규형이면 $MN$은 베타 정규형을 갖는가?
:::

:::solution
**1.** 대우를 보인다. $M \twoheadrightarrow_{\mathrm h} P$인 멈춘 꼴의 $P$가 없다고 하자. 표준화 정리의 (4)에서 (ii)와 (iii)이 같으므로 모든 $n$에서 $M \to_{\mathrm h}^n Q$인 $Q$가 있다. [[head-reduction-of-lambda-terms|머리 축약]]의 (3)에 의해 $MN \to_{\mathrm h}^n QN$이다. 모든 $n$에서 길이 $n$인 열이 있으므로 표준화 정리의 (4)의 마지막 문장에 의해 $MN$은 베타 정규형을 갖지 않는다.

**2.** 같은 가정에서 머리 축약의 (3)에 의해 $\operatorname{sub}_\sigma(M) \to_{\mathrm h}^n \operatorname{sub}_\sigma(Q)$이다. 나머지는 1과 같다.

**3.** 그렇지 않을 수 있다. $M = \lambda(v_0\boldsymbol{\Omega})$, $N = \mathsf{K}\mathsf{I}$로 두면 $\boldsymbol{\Omega}$가 닫힌 항이므로 머리 축약의 (6)에 의해
$$MN \to_{\mathrm h} \mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_{\mathrm h}^2 \mathsf{I}$$
이고 $\mathsf{I}$는 베타 정규형이다. 그러나 $\boldsymbol{\Omega}$는 [[beta-normal-form|베타 정규형]]의 (5)에 의해 정규형이 없으므로 그 (4)에 의해 $v_0\boldsymbol{\Omega}$와 $\lambda(v_0\boldsymbol{\Omega})$도 없다. $M$이 추상화, 곧 멈춘 꼴이라는 것은 1과 맞는다.

**4.** 성립하지 않는다. $M = N = \lambda(v_0v_0)$은 추상화이고 베타 정규형이지만 $MN = \boldsymbol{\Omega}$는 베타 정규형을 갖지 않는다.
:::
