---
written_by: Claude
status: reviewed
sources:
  - ref: selinger-lambda-calculus
    loc: "연습문제 26 (a), p.53 — 문제 '유형이 크면 테이트 집합도 큰가'의 항 λ(v₀𝖨)와 같은 항(λx.x(λy.y)에 유형을 붙인다)"
added: 2026-12-30
---

:::exercise[유형을 모두 구하기]
1. $\varepsilon \vdash \lambda\lambda\lambda(v_2(v_1v_0)) : T$인 유형 $T$를 모두 구하라.
2. $\lambda\lambda(v_1v_0(v_0v_1))$이 베타 정규형임을 보이고, 어떤 상수의 유형 배정 $\mathcal{T}$에 대해서도 유형을 갖지 않음을 보여라.
:::

:::solution
[[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 (1)로 되읽는다.

**1.** (iii)을 세 번 쓰면 $T = X \to Y \to Z \to D$이고, 맥락 $\Delta = \langle Z, Y, X \rangle$에서 $\Delta \vdash v_2(v_1v_0) : D$이다. $\Delta_0 = Z$, $\Delta_1 = Y$, $\Delta_2 = X$이다. (iv)와 (i)에 의해 $X = B \to D$이고 $\Delta \vdash v_1v_0 : B$인 $B$가 있다. 다시 (iv)와 (i)에 의해 $Y = Z \to B$이다. 그러므로
$$
\begin{aligned}
T = {} &(B \to D) \to (Z \to B) \\
&\to Z \to D
\end{aligned}
$$
이다. 거꾸로 $B$, $D$, $Z$가 어떤 유형이든 $X = B \to D$, $Y = Z \to B$로 두면 되읽기가 양방향이므로 이 $T$는 항의 유형이다. 구하는 것은 정확히 이 꼴의 유형 전체이다.

**2.** $v_1v_0(v_0v_1)$은 원자 항 $v_1$이 머리이고 인수가 $v_0$과 $v_0v_1$이다. [[beta-normal-form|베타 정규형]]의 (2)에 의해 $v_0v_1$이 베타 정규형이고, 따라서 주어진 항도 베타 정규형이다.

어떤 $\mathcal{T}$, $\Gamma$, $T$에서 $\Gamma \vdash_{\mathcal{T}} \lambda\lambda(v_1v_0(v_0v_1)) : T$라 하자. (iii)을 두 번 쓰면 $\Delta = Y \cdot (X \cdot \Gamma)$와 유형 $D$가 있어 $\Delta \vdash_{\mathcal{T}} v_1v_0(v_0v_1) : D$이다. (v)에 의해
$$
\begin{gathered}
\Delta \vdash_{\mathcal{T}} v_1 : B_1 \to B_2 \to D, \\
\Delta \vdash_{\mathcal{T}} v_0 : B_1, \quad \Delta \vdash_{\mathcal{T}} v_0v_1 : B_2
\end{gathered}
$$
인 $B_1$, $B_2$가 있다. (i)에 의해 $B_1 = Y$이고 $X = Y \to B_2 \to D$이다. 셋째 판단에서 (iv)와 (i)에 의해 $Y = X \to B_2$이다. [[propositional-formula|명제 논리식]]의 (3)의 (iii)에 의해 조건문은 두 성분보다 길므로, 첫 등식에서 $\operatorname{len}(X) > \operatorname{len}(Y)$이고 둘째 등식에서 $\operatorname{len}(Y) > \operatorname{len}(X)$이다. 모순이다.

변수를 자기 자신에 적용한 곳이 없어도, 두 변수를 서로에게 적용하면 유형이 없다.
:::

:::exercise[버려지는 인수의 축약 높이]
$h$는 축약 높이이고 $M, N \in \mathrm{SN}$이라 하자.

1. $(\lambda\operatorname{ren}_{\mathsf{s}}(M))N \in \mathrm{SN}$이고 $h\bigl((\lambda\operatorname{ren}_{\mathsf{s}}(M))N\bigr) = h(M) + h(N) + 1$임을 보여라.
2. $\mathsf{K}MN \in \mathrm{SN}$이고 $h(\mathsf{K}MN) = h(M) + h(N) + 2$임을 보여라.
3. $h\bigl(\mathsf{K}(\mathsf{I}v_0)(\mathsf{K}\mathsf{I}(\mathsf{I}v_1))\bigr)$을 구하라.
4. 두 걸음에 베타 정규형에 닿을 수 있으면서 축약 높이가 $100$ 이상인 항을 찾아라.
:::

:::solution
[[strongly-normalizing-term|강정규화하는 항]]의 진술을 "강정규화의 (2)"처럼 인용한다. 그 (7)의 (i)에 의해 $\to_\beta$의 갈래는 유한하므로 (2)를 쓸 수 있다. 곧 한 걸음 간 항이 모두 $\mathrm{SN}$의 원소이면 처음 항도 그렇고, 처음 항이 정규형이 아니면 그 높이는 한 걸음 간 항의 높이의 최댓값에 $1$을 더한 것이다.

**1.** $P = \operatorname{ren}_{\mathsf{s}}(M)$으로 쓰고, $h(M) + h(N)$에 대한 [[strong-induction|강한 귀납법]]을 쓴다. [[beta-reduction|베타 축약]]의 (1)에 의해 $(\lambda P)N$에서 한 걸음 간 항은 다음 세 가지이다.

- $(\lambda P')N$이고 $P \to_\beta P'$이다. 베타 축약의 (5)에 의해 이것은 $M \to_\beta M'$인 $M'$으로 $P' = \operatorname{ren}_{\mathsf{s}}(M')$이라는 것이다. 강정규화의 (1)에 의해 $M' \in \mathrm{SN}$이고 $h(M') \le h(M) - 1$이므로 귀납 가정에 의해 이 항은 $\mathrm{SN}$의 원소이고 높이는 $h(M') + h(N) + 1$이다. $M$이 정규형이 아니면 강정규화의 (2)에 의해 $h(M') = h(M) - 1$인 $M'$이 있으므로, 이 꼴의 항의 높이의 최댓값은 $h(M) + h(N)$이다.
- $(\lambda P)N'$이고 $N \to_\beta N'$이다. 같은 까닭으로 $\mathrm{SN}$의 원소이고, $N$이 정규형이 아니면 이 꼴의 항의 높이의 최댓값은 $h(M) + h(N)$이다.
- $P[N]$이다. $0 \notin \operatorname{FV}(P)$이므로 [[free-variables-of-a-lambda-term|자유 변수]]의 (5)에 의해 이것은 $M$이고 높이는 $h(M)$이다.

모두 $\mathrm{SN}$의 원소이므로 $(\lambda P)N \in \mathrm{SN}$이다. $M$이나 $N$이 정규형이 아니면 높이의 최댓값은 $h(M) + h(N)$이다. 둘 다 정규형이면 셋째 항만 있고 그 높이는 $h(M) = 0 = h(M) + h(N)$이다. 어느 경우든 $1$을 더하면 주장한 값이다.

**2.** $\mathsf{K} = \lambda\lambda v_1$은 베타 정규형이고 $(\lambda v_1)[M] = \lambda\operatorname{ren}_{\mathsf{s}}(M)$이다. 그래서 $\mathsf{K}MN$에서 한 걸음 간 항은 $\mathsf{K}M'N$($M \to_\beta M'$), $\mathsf{K}MN'$($N \to_\beta N'$), $(\lambda\operatorname{ren}_{\mathsf{s}}(M))N$이다. 셋째 항의 높이는 1에 의해 $h(M) + h(N) + 1$이다. $h(M) + h(N)$에 대한 귀납법으로 앞의 두 꼴은 $\mathrm{SN}$의 원소이고 높이는 $h(M) + h(N) + 1$ 이하이다. 따라서 $\mathsf{K}MN \in \mathrm{SN}$이고 높이는 $h(M) + h(N) + 2$이다.

**3.** 변수 $v$에서 $\mathsf{I}v$가 한 걸음 가는 항은 $v$뿐이므로 $h(\mathsf{I}v) = 1$이다. $\mathsf{I}$는 정규형이므로 2에 의해 $h(\mathsf{K}\mathsf{I}(\mathsf{I}v_1)) = 0 + 1 + 2 = 3$이고, 구하는 값은 $1 + 3 + 2 = 6$이다.

**4.** $N$을 변수 $v_0$을 $\mathsf{I}v_1$ 백 개에 차례로 적용한 항이라 하자. 강정규화의 (7)의 (vi)에 의해 $N \in \mathrm{SN}$이고 $h(N) = 100$이다. $M = \mathsf{K}v_0N$은 베타 축약의 (10)에 의해 두 걸음에 정규형 $v_0$으로 가지만, 2에 의해 $h(M) = 0 + 100 + 2 = 102$이다.

버려질 인수를 먼저 끝까지 줄이면 헛걸음이 그만큼 늘어난다. 그래도 $N \in \mathrm{SN}$인 한 끝은 난다.
:::

:::exercise[정렬하고 줄이는 규칙]
서로 다른 두 기호 $x$, $y$로 된 [[string-of-symbols|기호열]] 전체의 집합에서, 기호열 안의 이웃한 두 기호 하나를 다음처럼 바꾸는 것을 한 걸음 $\to$로 정한다. $yx$는 $xy$로, $xx$는 $x$로, $yy$는 $y$로 바꾼다.

1. $w$의 길이를 $\ell(w)$라 하고, $i < k$이고 $i$번째 기호가 $y$, $k$번째 기호가 $x$인 순서쌍 $(i, k)$의 개수를 $j(w)$라 하자. $\to$가 끝나고 축약 높이가 $h(w) \le \ell(w) + j(w)$임을 보여라.
2. $\to$가 합류함을 보여라.
3. 정규형을 모두 구하고, $w \leftrightarrow^* w'$인 것은 정확히 $w$와 $w'$에 나오는 기호가 같을 때임을 보여라.
:::

:::solution
**1.** 한 걸음마다 $\ell + j$가 $1$ 이상 줄어드는 것을 보인다.

- $yx$를 $xy$로 바꾸면 길이는 그대로이다. 바꾼 두 기호끼리의 순서쌍이 하나 없어지고, 이 둘 가운데 하나와 다른 자리의 기호, 또는 다른 자리의 기호끼리 만드는 순서쌍은 앞뒤 관계가 그대로여서 개수가 같다. 그래서 $j$는 $1$ 줄어든다.
- $xx$를 $x$로, $yy$를 $y$로 바꾸면 길이가 $1$ 줄어든다. 바꾼 뒤의 기호열은 같은 두 기호 가운데 하나를 지운 것이므로, 남은 순서쌍은 모두 지우기 전의 순서쌍에서 온다. 그래서 $j$는 늘지 않는다.

$\ell + j$의 값은 $0$ 이상이므로 $w \to^n w'$이면 $n \le \ell(w) + j(w)$이다. [[strongly-normalizing-term|강정규화하는 항]]의 정의에 의해 모든 $w$가 강정규화하고 $h(w) \le \ell(w) + j(w)$이다.

**2.** [[newmans-lemma-for-terminating-relations|뉴먼 보조정리]]의 (2)에 의해 국소 합류만 확인하면 된다. $w$의 두 자리에서 각각 한 걸음 갔다고 하자. 같은 자리이면 결과가 같다. 두 자리가 겹치지 않으면 남은 쪽을 마저 바꾸어 만난다. 한 기호가 겹치면 이웃한 세 기호를 보면 된다. 앞의 둘과 뒤의 둘이 모두 $xy$가 아니어야 하므로 세 기호는 $xxx$, $yyy$, $yxx$, $yyx$ 가운데 하나이다.

- $xxx$와 $yyy$에서는 두 결과가 같다.
- $yxx$에서 앞의 둘을 바꾸면 $xyx$이고 $xyx \to xxy \to xy$이다. 뒤의 둘을 바꾸면 $yx$이고 $yx \to xy$이다.
- $yyx$에서 앞의 둘을 바꾸면 $yx$이고 $yx \to xy$이다. 뒤의 둘을 바꾸면 $yxy$이고 $yxy \to xyy \to xy$이다.

어느 경우든 다시 만나므로 $\to$는 국소 합류하고, 따라서 합류한다.

**3.** 정규형에서는 이웃한 두 기호가 늘 $xy$이다. 길이가 $3$ 이상이면 둘째 기호가 $y$이면서 $x$여야 하므로 그런 정규형은 없다. 그러므로 정규형은 $\varepsilon$, $x$, $y$, $xy$ 넷이고, 이 넷에서 나가는 걸음은 실제로 없다.

한 걸음은 나오는 기호의 집합을 바꾸지 않는다. 그래서 $w$의 정규형은 $w$에 나오는 기호가 없으면 $\varepsilon$, $x$뿐이면 $x$, $y$뿐이면 $y$, 둘 다 나오면 $xy$이다. 곧 두 기호열의 정규형이 같은 것은 정확히 나오는 기호가 같을 때이다. 뉴먼 보조정리의 (3)에 의해 $w \leftrightarrow^* w'$인 것은 정확히 두 정규형이 같을 때이므로 결론을 얻는다.
:::

:::exercise[유형이 크면 테이트 집합도 큰가]
$A$, $A'$, $B$, $B'$은 유형이고 $C$는 화살표가 아닌 유형이다.

1. $\mathrm{RED}_{A'} \subseteq \mathrm{RED}_A$이고 $\mathrm{RED}_B \subseteq \mathrm{RED}_{B'}$이면 $\mathrm{RED}_{A \to B} \subseteq \mathrm{RED}_{A' \to B'}$임을 보여라.
2. $\mathrm{RED}_{C \to C} \subseteq \mathrm{RED}_{(C \to C) \to C}$임을 보여라.
3. $L = \lambda(v_0\mathsf{I})$가 $\mathrm{RED}_{(C \to C) \to C}$의 원소이지만 $\mathrm{RED}_{C \to C}$의 원소는 아님을 보여라.
:::

:::solution
[[tait-reducibility-sets|테이트 집합]]의 정의와 진술을 쓴다.

**1.** $M \in \mathrm{RED}_{A \to B}$이고 $N \in \mathrm{RED}_{A'}$이라 하자. $N \in \mathrm{RED}_A$이므로 $MN \in \mathrm{RED}_B \subseteq \mathrm{RED}_{B'}$이다. $N$은 아무것이나 잡았으므로 $M \in \mathrm{RED}_{A' \to B'}$이다. 앞쪽 유형의 포함은 방향이 뒤집힌다는 데 주의한다.

**2.** $C$가 화살표 유형이 아니므로 $\mathrm{RED}_C = \mathrm{SN}$이고, 테이트 집합의 (1)에 의해 $\mathrm{RED}_{C \to C} \subseteq \mathrm{SN} = \mathrm{RED}_C$이다. 1을 $A = C$, $A' = C \to C$, $B = B' = C$로 쓰면 된다.

**3.** *원소이다.* $N \in \mathrm{RED}_{C \to C}$라 하자. $\mathsf{I}$는 베타 정규형이므로 $\mathsf{I} \in \mathrm{SN} = \mathrm{RED}_C$이고, 따라서 $N\mathsf{I} \in \mathrm{RED}_C$이다. $\mathsf{I}$는 닫힌 항이므로 $(v_0\mathsf{I})[N] = N\mathsf{I}$이다. $N$은 아무것이나 잡았으므로 [[strong-normalization-of-simple-types|단순 유형의 강정규화]]의 (1)에 의해 $L \in \mathrm{RED}_{(C \to C) \to C}$이다.

*$\mathrm{RED}_{C \to C}$의 원소가 아니다.* $\omega = \lambda(v_0v_0)$, $N = \lambda(v_0\omega(v_0\omega))$로 두자. $\omega$는 베타 정규형이고, $v_0\omega(v_0\omega)$는 변수가 머리이고 인수 $\omega$, $v_0\omega$가 베타 정규형이므로 [[beta-normal-form|베타 정규형]]의 (2)에 의해 $N$도 베타 정규형이다. 그래서 $N \in \mathrm{SN} = \mathrm{RED}_C$이다. $\omega$와 $\mathsf{I}$는 닫힌 항이므로
$$
\begin{aligned}
LN \to_\beta N\mathsf{I} &\to_\beta \mathsf{I}\omega(\mathsf{I}\omega) \\
&\twoheadrightarrow_\beta \omega\omega = \boldsymbol{\Omega}
\end{aligned}
$$
이다. $LN \in \mathrm{SN}$이라면 [[strongly-normalizing-term|강정규화하는 항]]의 (7)의 (ii)에 의해 $\boldsymbol{\Omega} \in \mathrm{SN}$인데, 이것은 같은 (7)의 (vii)과 어긋난다. 따라서 $LN \notin \mathrm{SN} = \mathrm{RED}_C$이고 $L \notin \mathrm{RED}_{C \to C}$이다.

인수에 바라는 것이 많은 유형 $(C \to C) \to C$에는 더 많은 항이 든다.
:::

:::exercise[가정 하나가 가르는 닫힌 정규형]
$p$, $q$, $r$은 서로 다른 명제 변수이다.

1. 유형 $((p \to q) \to r) \to q \to r$을 갖는 닫힌 베타 정규형을 모두 구하라. 상수에는 유형을 주지 않는다.
2. $\varepsilon \vdash M : ((p \to q) \to r) \to p \to r$인 항 $M$이 없음을 보여라.
:::

:::solution
$e$를 $p$나 $q$ 가운데 하나라 하고 $D = (p \to q) \to r$로 두어 유형 $D \to e \to r$을 함께 살핀다.

[[closed-normal-forms-of-simple-types|닫힌 정규형]]의 (2)를 다음 꼴로 쓴다. 상수에 유형이 없으므로 머리의 원자 항은 변수이다. 맥락 $\Gamma$에서 유형 $A$를 갖는 베타 정규형이 추상화가 아니거나 $A$가 화살표가 아니면, 그 항은 $v_nN_1 \cdots N_k$이고 $\Gamma_n = B_1 \to \cdots \to B_k \to A$이다. 이때 $A$를 $\Gamma_n$의 **꼬리**라 하자. $D$의 꼬리는 $D$($k = 0$)와 $r$($k = 1$)뿐이고, 명제 변수의 꼬리는 자기 자신뿐이다.

$N$이 베타 정규형이고 $\varepsilon \vdash N : D \to e \to r$이라 하자.

- 빈 맥락에는 변수가 없으므로 $N$은 추상화이다. [[generation-and-substitution-for-typing|유형의 되읽기]]의 (1)의 (iii)에 의해 $N = \lambda P$이고 $\langle D \rangle \vdash P : e \to r$이다.
- $P$가 추상화가 아니면 $e \to r$이 $D$의 꼬리여야 한다. $e$는 변수이고 $p \to q$는 변수가 아니므로 $e \to r \ne D$이고, $e \to r \ne r$이다. 그래서 $P = \lambda Q$이고 $\langle e, D \rangle \vdash Q : r$이다.
- $r$은 화살표가 아니다. $r$이 꼬리인 것은 $D$에서 $k = 1$일 때뿐이므로($e \ne r$) $Q = v_1N_1$이고 $\langle e, D \rangle \vdash N_1 : p \to q$이다.
- $p \to q$는 $e$의 꼬리도 $D$의 꼬리도 아니다($p \ne p \to q$이므로 $p \to q \ne D$이다). 그래서 $N_1 = \lambda R$이고 $\langle p, e, D \rangle \vdash R : q$이다.
- $q$는 화살표가 아니다. $p$와 $D$의 꼬리에는 $q$가 없으므로 $q$는 $e$의 꼬리여야 한다. 곧 $e = q$이고 $R = v_1$이다.

**1.** $e = q$이면 $N = \lambda\lambda(v_1(\lambda v_1))$이다. 위의 맥락들에서 거꾸로 규칙을 쓰면 $\langle p, q, D \rangle \vdash v_1 : q$, $\langle q, D \rangle \vdash \lambda v_1 : p \to q$, $\langle q, D \rangle \vdash v_1(\lambda v_1) : r$이므로 이 항은 실제로 그 유형을 갖는다. 닫힌 베타 정규형은 이것 하나이다.

**2.** $e = p$이면 마지막 단계에서 $e = q$가 될 수 없으므로 닫힌 베타 정규형이 없다. $\varepsilon \vdash M : D \to p \to r$인 $M$이 있다면 [[strong-normalization-of-simple-types|단순 유형의 강정규화]]의 (4)에 의해 같은 유형을 갖는 닫힌 베타 정규형이 있어야 하므로 모순이다.

$q$를 가지고 있으면 인수를 버리는 함수로 $p \to q$를 만들 수 있지만, $p$를 가지고 있는 것은 $p \to q$를 만드는 데 도움이 되지 않는다.
:::

:::exercise[유형이 없는 고정점 결합자]
$x$는 변수이다.

1. 항 $Y$가 $Yx =_\beta x(Yx)$를 만족하면, $Yx$는 어떤 상수의 유형 배정 $\mathcal{T}$에 대해서도 유형을 갖지 않음을 보여라.
2. $Y$가 닫힌 순수한 항이고 모든 항 $F$에서 $YF =_\beta F(YF)$이면 $Y$는 유형을 갖지 않음을 보여라.
3. 2에서 "모든 항 $F$에서"를 "어떤 닫힌 항 $F$에서"로 바꾸면 거짓이 되는 예를 들어라.
:::

:::solution
**1.** $\Gamma \vdash_{\mathcal{T}} Yx : A$라 하자. [[strong-normalization-of-simple-types|단순 유형의 강정규화]]의 (4)에 의해 $Yx$는 베타 정규형 $N$을 갖는다. $Yx =_\beta N$이므로 [[beta-reduction|베타 축약]]의 (2)에 의해
$$N =_\beta Yx =_\beta x(Yx) =_\beta xN$$
이다. $x$는 추상화가 아니므로 [[beta-normal-form|베타 정규형]]의 (1)에 의해 $xN$도 베타 정규형이다. [[church-rosser-theorem|처치–로서 정리]]의 (2)에 의해 $N = xN$이다. 그러나 [[lambda-term|람다 항]]의 (4)에 의해 $xN$은 $N$보다 길다. 모순이다.

**2.** $Y$가 어떤 $\mathcal{T}$에 대해 유형을 갖는다고 하자. $Y$는 순수한 항이므로 [[simply-typed-lambda-terms|단순 유형]]의 (3)에 의해 상수에 유형을 주지 않아도 같은 맥락에서 같은 유형을 갖고, 닫힌 항이므로 [[generation-and-substitution-for-typing|유형의 되읽기와 대입]]의 (2)의 (ii)에 의해 $\varepsilon \vdash Y : T$인 $T$가 있다. [[closed-normal-forms-of-simple-types|닫힌 정규형]]의 (3)에 의해 $T$는 화살표 유형이다. $T = (B \to D)$라 하자. 되읽기의 (2)의 (ii)에 의해 $\langle B \rangle \vdash Y : B \to D$이고 $\langle B \rangle \vdash v_0 : B$이므로 $\langle B \rangle \vdash Yv_0 : D$이다. 그런데 가정에서 $Yv_0 =_\beta v_0(Yv_0)$이므로 1과 어긋난다.

**3.** $Y = F = \mathsf{I}$이면 $YF = \mathsf{I}\mathsf{I} \to_\beta \mathsf{I}$이고 $F(YF) = \mathsf{I}(\mathsf{I}\mathsf{I}) \twoheadrightarrow_\beta \mathsf{I}$이므로 $YF =_\beta F(YF)$이다. $\mathsf{I}$는 닫힌 순수한 항이고 유형 $p_1 \to p_1$을 갖는다. 고정점이 있다는 것만으로는 유형이 없다고 할 수 없고, 고정점을 모든 항에 한꺼번에 주는 항이 유형을 갖지 않는 것이다.
:::
