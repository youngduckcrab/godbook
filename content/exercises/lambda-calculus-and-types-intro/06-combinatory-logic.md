---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[합성하는 조합항]
$\mathbf{B} = \mathbf{S}(\mathbf{K}\mathbf{S})\mathbf{K}$로 두자. $M$, $N$, $P$, $Q$는 조합항이다.

1. $\mathbf{B}$가 정규형임을 보이고, $\mathbf{B}MNP$가 네 걸음에 $M(NP)$로 감을 보여라.
2. $\mathbf{B}(\mathbf{B}MN)PQ$와 $\mathbf{B}M(\mathbf{B}NP)Q$가 약한 동치임을 보여라.
3. $M$이 변수이면 $\mathbf{B}(\mathbf{B}MN)P$와 $\mathbf{B}M(\mathbf{B}NP)$는 $N$, $P$가 무엇이든 약한 동치가 아님을 보여라.
:::

:::solution
[[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 진술을 "조합항의 (8)"처럼 인용한다.

**1.** $\mathbf{B}$는 머리가 $\mathbf{S}$이고 인수가 $\mathbf{K}\mathbf{S}$와 $\mathbf{K}$ 둘이다. $\mathbf{K}\mathbf{S}$는 머리가 $\mathbf{K}$이고 인수가 정규형 $\mathbf{S}$ 하나이다. $(\mathbf{K}, 1)$과 $(\mathbf{S}, 2)$는 막혀 있으므로, 조합항의 (8)을 두 번 쓰면 $\mathbf{K}\mathbf{S}$와 $\mathbf{B}$는 정규형이다. 또
$$
\begin{aligned}
\mathbf{B}MNP &= \mathbf{S}(\mathbf{K}\mathbf{S})\mathbf{K}MNP \\
&\to_{\mathrm{w}} \mathbf{K}\mathbf{S}M(\mathbf{K}M)NP \\
&\to_{\mathrm{w}} \mathbf{S}(\mathbf{K}M)NP \\
&\to_{\mathrm{w}} \mathbf{K}MP(NP) \\
&\to_{\mathrm{w}} M(NP)
\end{aligned}
$$
이다.

**2.** 1을 거듭 쓴다. 약한 축약은 적용에 맞으므로
$$
\begin{aligned}
\mathbf{B}(\mathbf{B}MN)PQ &\twoheadrightarrow_{\mathrm{w}} \mathbf{B}MN(PQ) \\
&\twoheadrightarrow_{\mathrm{w}} M(N(PQ)), \\
\mathbf{B}M(\mathbf{B}NP)Q &\twoheadrightarrow_{\mathrm{w}} M(\mathbf{B}NPQ) \\
&\twoheadrightarrow_{\mathrm{w}} M(N(PQ))
\end{aligned}
$$
이다. 같은 조합항으로 가므로 [[weak-reduction-is-confluent|약한 축약의 합류]]의 (1)에 의해 둘은 약한 동치이다.

**3.** 1의 계산의 앞 두 걸음은 $\mathbf{B}XY \twoheadrightarrow_{\mathrm{w}} \mathbf{S}(\mathbf{K}X)Y$라는 것이다. 그래서
$$
\begin{aligned}
&\mathbf{B}(\mathbf{B}MN)P \\
&\quad \twoheadrightarrow_{\mathrm{w}} \mathbf{S}(\mathbf{K}(\mathbf{B}MN))P \\
&\quad \twoheadrightarrow_{\mathrm{w}} \mathbf{S}(\mathbf{K}(\mathbf{S}(\mathbf{K}M)N))P, \\
&\mathbf{B}M(\mathbf{B}NP) \\
&\quad \twoheadrightarrow_{\mathrm{w}} \mathbf{S}(\mathbf{K}M)(\mathbf{B}NP)
\end{aligned}
$$
이다. 두 항이 약한 동치라 하자. $(\mathbf{S}, 2)$가 막혀 있으므로 합류의 (4)에 의해 첫째 인수끼리 약한 동치이다. 곧 $\mathbf{K}(\mathbf{S}(\mathbf{K}M)N) =_{\mathrm{w}} \mathbf{K}M$이고, (4)의 마지막 문장에 의해 $\mathbf{S}(\mathbf{K}M)N =_{\mathrm{w}} M$이다. 그런데 $M$은 변수이므로 $(M, 0)$은 막혀 있고 머리 $\mathbf{S}$와 $M$이 다르다. (4)에 의해 이것은 약한 동치일 수 없다.

함수의 합성은 결합법칙을 만족하지만, 조합항 $\mathbf{B}$로 나타낸 합성은 인수를 하나 더 주어야 같아진다.
:::

:::exercise[복사하는 상수가 없는 조합항]
조합항 $M$의 기호열로서의 길이를 $|M|$이라 하자.

1. $M$에 $\mathbf{S}$가 나오지 않고 $M \to_{\mathrm{w}}^n M'$이면 $M'$에도 $\mathbf{S}$가 나오지 않고 $|M'| + 4n \le |M|$임을 보여라.
2. $\mathbf{S}$가 나오지 않는 조합항은 모두 정규형을 가짐을 보여라. 또 1의 부등식이 등식이 되면서 $M'$이 정규형인 예를 모든 $n$에서 하나씩 들어라.
3. $\mathbf{S}MNP \to_{\mathrm{w}} MP(NP)$에서 길이는 얼마나 달라지는가? 이 걸음에서 길이가 줄어들 수 있는가?
:::

:::solution
[[lambda-term|람다 항]]의 (4)에 의해 $|MN| = 1 + |M| + |N|$이고 원자 항의 길이는 $1$이며 모든 항의 길이는 $1$ 이상이다. [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 진술을 "조합항의 (4)"처럼 인용한다.

**1.** 먼저 $n = 1$일 때를 $M$의 길이에 대한 귀납법으로 보인다. 조합항의 (4)에 의해 원자 항에서 나가는 걸음은 없으므로 $M = LN$이고 다음 가운데 하나이다. $L$과 $N$에도 $\mathbf{S}$가 나오지 않는다.

- $M' = L'N$이고 $L \to_{\mathrm{w}} L'$이다. $L$은 $M$보다 짧으므로 귀납 가정에 의해 $L'$에 $\mathbf{S}$가 나오지 않고 $|L'| + 4 \le |L|$이다. 양변에 $1 + |N|$을 더하면 된다.
- $M' = LN'$이고 $N \to_{\mathrm{w}} N'$이다. 앞과 같다.
- $L = \mathbf{K}M'$이다. $M'$은 $M$의 일부이므로 $\mathbf{S}$가 나오지 않는다. $|M| = 1 + (1 + 1 + |M'|) + |N| = 3 + |M'| + |N| \ge |M'| + 4$이다.
- $L = \mathbf{S}AB$인 경우는 $\mathbf{S}$가 나오므로 없다.

$n = 0$이면 $M' = M$이고 부등식은 등식이다. 일반의 $n$은 $n = 1$인 경우를 걸음마다 써서 더하면 된다.

**2.** 1에 의해 $M$에서 $n$걸음을 갈 수 있으면 $1 + 4n \le |M'| + 4n \le |M|$이므로 $n \le (|M| - 1)/4$이다. 그러므로 갈 수 있는 걸음 수 가운데 가장 큰 것이 있고, 그만큼 간 항에서는 더 나갈 걸음이 없다. 이것이 $M$의 정규형이다.

변수 $x$로 $T_0 = x$, $T_{n+1} = \mathbf{K}T_nx$라 하자. $\mathbf{K}T_nx \to_{\mathrm{w}} T_n$이므로 $T_n \to_{\mathrm{w}}^n x$이다. $|T_{n+1}| = 3 + |T_n| + 1 = |T_n| + 4$이므로 $|T_n| = 1 + 4n = |x| + 4n$이다. $x$는 정규형이다.

**3.** $|\mathbf{S}MNP| = 4 + |M| + |N| + |P|$이다. 오른쪽은
$$
\begin{aligned}
&|MP(NP)| \\
&\quad = 1 + (1 + |M| + |P|) \\
&\qquad + (1 + |N| + |P|) \\
&\quad = 3 + |M| + |N| + 2|P|
\end{aligned}
$$
이다. 뒤의 것에서 앞의 것을 빼면 $|P| - 1$이다. $|P| \ge 1$이므로 길이는 줄지 않고, $P$가 원자 항이면 그대로이며 아니면 늘어난다. 그래서 2의 논증은 $\mathbf{S}$가 나오는 항에는 쓸 수 없다.
:::

:::exercise[인수를 복사하는 두 조합항]
$x$와 $y$는 서로 다른 변수이다. $\varphi$와 $\psi$는 [[combinatory-terms-and-lambda-terms|조합항과 람다 항의 번역]]의 것이다.

1. $W_1 = \lambda^* xy.xyy$를 $\mathbf{S}$, $\mathbf{K}$, $\mathbf{I}$로 적어라.
2. $W_2 = \mathbf{S}\mathbf{S}(\mathbf{S}\mathbf{K})$로 두자. 모든 조합항 $M$, $N$에서 $W_1MN$과 $W_2MN$이 모두 $MNN$으로 가지만, $W_1$과 $W_2$는 약한 동치가 아님을 보여라.
3. $\varphi(W_1) =_\beta \varphi(W_2)$임을 보여라.
:::

:::solution
**1.** [[bracket-abstraction|괄호 추상화]]의 세 등식을 쓴다. $xyy = (xy)y$이고 $\lambda^* y.xy = \mathbf{S}(\mathbf{K}x)\mathbf{I}$이므로
$$\lambda^* y.xyy = \mathbf{S}(\mathbf{S}(\mathbf{K}x)\mathbf{I})\mathbf{I}$$
이다. 이제 $x$를 묶는다. 안쪽부터 차례로
$$
\begin{aligned}
&\lambda^* x.\mathbf{K}x = \mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I}, \\
&\lambda^* x.\mathbf{S}(\mathbf{K}x) \\
&\quad = \mathbf{S}(\mathbf{K}\mathbf{S})(\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I})
\end{aligned}
$$
이다. 이 둘째 항을 $E$라 하면
$$
\begin{aligned}
&\lambda^* x.\mathbf{S}(\mathbf{K}x)\mathbf{I} = \mathbf{S}E(\mathbf{K}\mathbf{I}), \\
&\lambda^* x.\mathbf{S}(\mathbf{S}(\mathbf{K}x)\mathbf{I}) \\
&\quad = \mathbf{S}(\mathbf{K}\mathbf{S})(\mathbf{S}E(\mathbf{K}\mathbf{I}))
\end{aligned}
$$
이고, 마지막으로
$$
\begin{gathered}
W_1 = \mathbf{S}\bigl(\mathbf{S}(\mathbf{K}\mathbf{S})(\mathbf{S}E(\mathbf{K}\mathbf{I}))\bigr)(\mathbf{K}\mathbf{I}), \\
E = \mathbf{S}(\mathbf{K}\mathbf{S})(\mathbf{S}(\mathbf{K}\mathbf{K})\mathbf{I})
\end{gathered}
$$
이다.

**2.** 괄호 추상화의 (5)에 의해 $W_1MN \twoheadrightarrow_{\mathrm{w}} (xyy)[M/x, N/y] = MNN$이다. 또
$$
\begin{aligned}
W_2MN &= \mathbf{S}\mathbf{S}(\mathbf{S}\mathbf{K})MN \\
&\to_{\mathrm{w}} \mathbf{S}M(\mathbf{S}\mathbf{K}M)N \\
&\to_{\mathrm{w}} MN(\mathbf{S}\mathbf{K}MN) \\
&\to_{\mathrm{w}} MN(\mathbf{K}N(MN)) \\
&\to_{\mathrm{w}} MNN
\end{aligned}
$$
이다. 한편 $W_1$과 $W_2$에서 $\mathbf{S}$가 머리인 곳의 인수는 언제나 둘 이하이고 $\mathbf{K}$가 머리인 곳의 인수는 하나 이하이다($\mathbf{I} = \mathbf{S}\mathbf{K}\mathbf{K}$도 그렇다). [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 (8)을 안쪽부터 쓰면 둘 다 정규형이다. 둘은 머리가 $\mathbf{S}$이고 인수가 둘인데, 첫째 인수가 $W_2$에서는 원자 항 $\mathbf{S}$이고 $W_1$에서는 적용이므로 서로 다른 항이다. [[weak-reduction-is-confluent|약한 축약의 합류]]의 (2)에 의해 둘은 약한 동치가 아니다.

**3.** $\psi(\lambda xy.xyy) = \lambda^* xy.xyy = W_1$이므로, 번역의 (4)에 의해 $\varphi(W_1) \twoheadrightarrow_\beta \lambda xy.xyy$이다.

$\varphi(W_2) = \mathsf{S}\mathsf{S}(\mathsf{S}\mathsf{K})$를 줄인다. $x$, $y$, $z$, $w$를 서로 다른 변수라 하자. $\mathsf{S} = \lambda xyz.xz(yz)$이고 $\mathsf{S}$와 $\mathsf{S}\mathsf{K}$는 닫힌 항이므로 [[beta-reduction|베타 축약]]의 (8)과 [[substitution-lemma-for-lambda-terms|대입 보조정리]]의 (2)에 의해
$$
\begin{aligned}
\mathsf{S}\mathsf{S}(\mathsf{S}\mathsf{K}) &\to_\beta (\lambda yz.\mathsf{S}z(yz))(\mathsf{S}\mathsf{K}) \\
&\to_\beta \lambda z.\mathsf{S}z(\mathsf{S}\mathsf{K}z)
\end{aligned}
$$
이다. 본체에서 $\mathsf{S} = \lambda xyw.xw(yw)$로 적으면, $w$는 $z$와 $\mathsf{S}\mathsf{K}z$의 자유 변수가 아니므로 같은 까닭으로
$$\mathsf{S}z(\mathsf{S}\mathsf{K}z) \twoheadrightarrow_\beta \lambda w.zw(\mathsf{S}\mathsf{K}zw)$$
이다. 베타 축약의 (10)에 의해 $\mathsf{S}\mathsf{K}zw \twoheadrightarrow_\beta \mathsf{K}w(zw) \twoheadrightarrow_\beta w$이다. 따라서
$$\varphi(W_2) \twoheadrightarrow_\beta \lambda zw.zww = \lambda xy.xyy$$
이다. 마지막 등호는 묶인 변수의 이름만 바꾼 것이다(대입 보조정리의 (4)). $\varphi(W_1)$과 $\varphi(W_2)$가 같은 항으로 가므로 둘은 베타 동치이다.

람다 항으로 옮기면 같아지는 두 조합항을 약한 축약은 구별한다.
:::

:::exercise[조합항의 고정점]
$x$와 $y$가 서로 다른 변수일 때 $U = \lambda^* xy.y(xxy)$, $Z = UU$로 두자.

1. $Z$가 닫힌 조합항이고, 모든 조합항 $M$에서 $ZM \twoheadrightarrow_{\mathrm{w}} M(ZM)$임을 보여라.
2. $X =_{\mathrm{w}} \mathbf{S}X$인 닫힌 조합항 $X$를 하나 찾아라.
3. $X =_{\mathrm{w}} \mathbf{S}X$인 조합항 $X$는 정규형을 갖지 않음을 보여라.
:::

:::solution
**1.** $y(xxy)$의 자유 변수는 $x$, $y$뿐이므로 [[bracket-abstraction|괄호 추상화]]의 (5)의 마지막 문장에 의해 $U$는 닫힌 항이고, $Z = UU$도 닫힌 항이다. 같은 (5)의 앞 문장에 의해
$$
\begin{aligned}
ZM &= UUM \\
&\twoheadrightarrow_{\mathrm{w}} (y(xxy))[U/x, M/y] \\
&= M(UUM) = M(ZM)
\end{aligned}
$$
이다.

**2.** $X = Z\mathbf{S}$로 두면 닫힌 항이고, 1에 의해 $X = Z\mathbf{S} \twoheadrightarrow_{\mathrm{w}} \mathbf{S}(Z\mathbf{S}) = \mathbf{S}X$이다. 따라서 $X =_{\mathrm{w}} \mathbf{S}X$이다.

**3.** $X$가 정규형 $N$을 갖는다고 하자. $X =_{\mathrm{w}} N$이므로 [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 (5)에 의해 $\mathbf{S}X =_{\mathrm{w}} \mathbf{S}N$이고, 따라서 $N =_{\mathrm{w}} X =_{\mathrm{w}} \mathbf{S}X =_{\mathrm{w}} \mathbf{S}N$이다. $(\mathbf{S}, 1)$은 막혀 있고 $N$은 정규형이므로 같은 항목의 (8)에 의해 $\mathbf{S}N$도 정규형이다. [[weak-reduction-is-confluent|약한 축약의 합류]]의 (2)에 의해 $N = \mathbf{S}N$이다. 그런데 [[lambda-term|람다 항]]의 (4)에 의해 $\mathbf{S}N$은 $N$보다 길다. 모순이다.
:::

:::exercise[조합 쌍의 한쪽만 있는 연산]
$0$ 이상인 정수 전체의 집합 $\mathbb{Z}_{\ge 0}$에서 이항연산 $\cdot$를 다음으로 정한다. $a$, $b$는 $0$ 이상인 정수이다.
$$
\begin{gathered}
0 \cdot b = 2b + 1, \quad (2a + 1) \cdot b = a, \\
(2a + 2) \cdot b = 0
\end{gathered}
$$
$x \cdot y$를 $xy$로 줄여 쓰고 왼쪽부터 묶는다.

1. 모든 $x$, $y$에서 $kxy = x$인 $k$를 찾아라.
2. 모든 $x$, $y$, $z$에서 $sxyz = xz(yz)$인 $s$는 없음을 보여라.
:::

:::solution
모든 $0$ 이상인 정수는 $0$, $2a + 1$, $2a + 2$ 가운데 한 꼴로 정확히 한 가지로 쓰이므로 연산은 잘 정해져 있다.

**1.** $k = 0$이다. $0x = 2x + 1$이고 $(2x + 1)y = x$이므로 $0xy = x$이다.

**2.** 그런 $s$가 있다고 하자. $00 = 1$이고 $10 = 0$이라는 것을 쓴다($1 = 2 \cdot 0 + 1$).

*$s = 0$일 때.* $x = y = z = 0$을 넣는다. 왼쪽은 1에 의해 $0000 = (000)0 = 00 = 1$이다. 오른쪽은 $00(00) = 11$이고, $1 \cdot 1 = 0$이다. $1 \ne 0$이므로 모순이다.

*$s \ne 0$일 때.* $s = 2a + 1$이면 모든 $x$에서 $sx = a$이고, $s = 2a + 2$이면 모든 $x$에서 $sx = 0$이다. 어느 쪽이든 $sx$는 $x$와 관계없으므로 $sxyz$도 그렇다. 그러면 $y = z = 0$일 때 오른쪽 $x0(00) = x0 \cdot 1$의 값도 $x$와 관계없어야 한다. 그런데

- $x = 1$이면 $10 = 0$이고 $0 \cdot 1 = 3$이다.
- $x = 3$이면 $3 = 2 \cdot 1 + 1$이므로 $30 = 1$이고 $1 \cdot 1 = 0$이다.

$3 \ne 0$이므로 모순이다.

그래서 이 연산은 [[combinatory-algebra|조합 대수]]가 아니다. 상수함수를 원소로 나타내는 $k$가 있다고 해서 인수를 나누어 주는 $s$까지 있는 것은 아니다.
:::

:::exercise[원소가 나타내는 함수]
$(A, \cdot)$가 [[combinatory-algebra|조합 대수]]이고 $(k, s)$가 그 조합 쌍이라 하자. $a \in A$마다 함수 $f_a : A \to A$를 $f_a(x) = ax$로 정하고, 이런 함수를 원소로 나타나는 함수라 하자.

1. 항등함수와 모든 상수함수가 원소로 나타남을 보이고, $f_a \circ f_b = f_c$인 $c$를 $k$, $s$, $a$, $b$로 적어라.
2. $A = \mathrm{CL}/{=_{\mathrm{w}}}$에서 $f_a = f_b$이지만 $a \ne b$인 $a$, $b$를 $\mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{S}$를 써서 찾아라.
3. $A$에서 $A$로의 함수가 모두 원소로 나타나는 것은 정확히 $A$의 원소가 하나일 때임을 보여라.
:::

:::solution
조합 대수 항목의 진술을 "대수의 (2)"처럼 인용한다.

**1.** $i = skk$이면 대수의 (2)의 (i)에 의해 $ix = x$이므로 $f_i$는 항등함수이다. $c_0 \in A$이면 $kc_0x = c_0$이므로 $f_{kc_0}$은 값이 늘 $c_0$인 함수이다. 또 $c = s(ka)b$로 두면
$$
\begin{aligned}
cx = s(ka)bx &= kax(bx) \\
&= a(bx)
\end{aligned}
$$
이므로 $f_c = f_a \circ f_b$이다.

**2.** $a = [\mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{S}]$, $b = [\mathbf{S}]$로 둔다. 조합항 $M$에서
$$
\begin{aligned}
\mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{S}M &\to_{\mathrm{w}} \mathbf{K}\mathbf{I}M(\mathbf{S}M) \\
&\to_{\mathrm{w}} \mathbf{I}(\mathbf{S}M) \twoheadrightarrow_{\mathrm{w}} \mathbf{S}M
\end{aligned}
$$
이므로 모든 $[M]$에서 $a[M] = [\mathbf{S}M] = b[M]$이다. 곧 $f_a = f_b$이다. 한편 [[combinatory-term-and-weak-reduction|조합항과 약한 축약]]의 (8)에 의해 $\mathbf{S}(\mathbf{K}\mathbf{I})\mathbf{S}$와 $\mathbf{S}$는 정규형이고, 앞의 것은 적용이고 뒤의 것은 원자 항이므로 서로 다르다. [[weak-reduction-is-confluent|약한 축약의 합류]]의 (2)에 의해 약한 동치가 아니므로 $a \ne b$이다.

**3.** $A$의 원소가 하나이면 $A$에서 $A$로의 함수는 하나뿐이고, 그것은 $f_k$이다.

$A$는 $k$를 원소로 가지므로 공집합이 아니다. 원소가 하나가 아니면 서로 다른 $p, q \in A$가 있다. 함수 $g : A \to A$를 $xx \ne p$이면 $g(x) = p$, $xx = p$이면 $g(x) = q$로 정하자. 그러면 모든 $x \in A$에서 $g(x) \ne xx$이다. $g = f_a$인 $a$가 있다면 $g(a) = f_a(a) = aa$가 되어 모순이다. 따라서 $g$는 원소로 나타나지 않는다.

대수의 (1)에 의해 원소로 나타나는 것이 보장되는 함수는 적용 다항함수이다. $g$는 두 원소가 같은지에 따라 값을 나누므로 거기에 들지 않는다.
:::
