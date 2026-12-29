---
written_by: Claude
status: reviewed
sources:
  - ref: de-wolf-quantum-computing
    loc: "16.6절 Example 4: Quantum fingerprinting, Figure 16.3, p.141 — 문제 '제어된 맞바꿈으로 두 상태벡터 견주기'와 같은 회로와 같은 확률(출처는 SWAP-test 라 부르고 결과 1의 확률이 (1 − |⟨φ_x|φ_y⟩|²)/2 라고 적는다)"
  - ref: de-wolf-quantum-computing
    loc: "4장 Exercises, Exercise 4(a), p.35 — 문제 '전역 위상까지 고려한 위상 게이트의 오차'와 이웃한 발상(출처는 항등행렬과 위상 게이트의 거리를 작용소 노름으로 구하게 한다. 이 문제는 절댓값이 1인 수를 곱해 가장 가깝게 만든 값을 구한다)"
added: 2026-12-29
---

큐비트의 자리는 왼쪽부터 $1, 2, \dots$이고, 회로를 게이트의 곱으로 적을 때 먼저 쓰는 게이트가 오른쪽에 온다. $\mathsf{CNOT}_{(j, l)}$은 $j$번째 큐비트로 제어하고 $l$번째 큐비트를 뒤집는다.

:::exercise[이웃한 자리의 CNOT 만으로 멀리 있는 자리 잇기]
$n \ge 3$이고, $n$ 큐비트에서 $1 \le j \le n - 1$인 $\mathsf{CNOT}_{(j, j+1)}$만 쓸 수 있다고 하자.

1. $n = 3$일 때 다음을 보여라.
   $$
   \begin{aligned}
   &\mathsf{CNOT}_{(1, 2)}\mathsf{CNOT}_{(2, 3)} \\
   &\quad \mathsf{CNOT}_{(1, 2)}\mathsf{CNOT}_{(2, 3)} \\
   &= \mathsf{CNOT}_{(1, 3)}
   \end{aligned}
   $$
2. $2 \le m \le n$이라 하자. $e_x$를, $2 \le j \le m$인 $j$마다 $x_j$를 $x_j + x_1$로 바꾼 $e_{x'}$으로 보내는 크기가 $2m - 3$인 회로를 만들어라.
3. $\mathsf{CNOT}_{(1, n)}$을 정하는 크기가 $4(n - 2)$인 회로를 만들어라.
:::

:::solution
[[bell-basis|벨 상태벡터]]의 $\mathsf{CNOT}\,e_{(a, b)} = e_{(a, a+b)}$와 [[quantum-circuit|양자 회로와 게이트]]의 (1)의 (i)에 의해, $\mathsf{CNOT}_{(j, l)}$은 $e_x$를 $x_l$만 $x_l + x_j$로 바꾼 기준벡터로 보낸다. 작용소는 기준벡터에서의 값으로 정해지므로 $e_x$가 어디로 가는지만 보면 된다.

**1.** 오른쪽 게이트부터 차례로 쓰면 $(a, b, c)$는
$$
\begin{aligned}
&(a,\ b,\ b + c), \\
&(a,\ a + b,\ b + c), \\
&(a,\ a + b,\ a + c), \\
&(a,\ b,\ a + c)
\end{aligned}
$$
로 바뀐다. 셋째 줄에서 $(a + b) + (b + c) = a + c$, 넷째 줄에서 $a + (a + b) = b$를 썼다. 마지막은 $\mathsf{CNOT}_{(1, 3)}$이 주는 값이다.

**2.** 먼저 $\mathsf{CNOT}_{(j-1, j)}$를 $j = m, m - 1, \dots, 3$의 차례로 쓴다($m - 2$개. $m = 2$이면 없다). $\mathsf{CNOT}_{(j-1, j)}$를 쓸 때 $j - 1$번째 성분은 아직 처음 값 $x_{j-1}$이므로, 끝나면 $3 \le j \le m$인 $j$번째 성분은 $x_j + x_{j-1}$이고 첫째와 둘째 성분은 그대로이다.

이어서 $\mathsf{CNOT}_{(j-1, j)}$를 $j = 2, 3, \dots, m$의 차례로 쓴다($m - 1$개). 첫 게이트 뒤에 둘째 성분은 $x_2 + x_1$이다. $3 \le j \le m$이고 $j - 1$번째 성분이 $x_{j-1} + x_1$이 되었으면, $\mathsf{CNOT}_{(j-1, j)}$ 뒤에 $j$번째 성분은
$$
(x_j + x_{j-1}) + (x_{j-1} + x_1) = x_j + x_1
$$
이다. 귀납법으로 모든 $j$에서 바라는 값을 얻는다. 게이트는 $(m - 2) + (m - 1) = 2m - 3$개이다.

**3.** 2의 회로를 $m = n$으로 쓴 뒤 $m = n - 1$로 한 번 더 쓴다($n \ge 3$이므로 $n - 1 \ge 2$이다). 첫째 성분은 줄곧 $x_1$이다. $2 \le j \le n - 1$이면 $x_1$이 두 번 더해져 $x_j$로 돌아오고, $n$번째 성분에는 한 번만 더해져 $x_n + x_1$이 된다. 이것은 $\mathsf{CNOT}_{(1, n)}$이다. 양자 회로와 게이트의 (6)의 (i)에 의해 크기는 $(2n - 3) + (2(n - 1) - 3) = 4n - 8 = 4(n - 2)$이다. $n = 3$이면 크기가 $4$이고 1의 회로와 같은 크기이다.
:::

:::exercise[토폴리 게이트 하나로 만든 제어된 맞바꿈]
$U_\sigma$를 두 큐비트의 맞바꿈 사상이라 하자. $C(U_\sigma)$는 세 큐비트의 유니터리 사상이다.

1. $C(U_\sigma)$를 토폴리 게이트 $3$개로 된 회로로 만들어라.
2. $C(U_\sigma)$를 토폴리 게이트 $1$개와 $\mathsf{CNOT}$ $2$개로 된 회로로 만들어라.
:::

:::solution
**1.** [[controlled-gates|제어 게이트]]의 (3)의 (iv)에 의해 $U_\sigma = \mathsf{CNOT}_{(1, 2)}\mathsf{CNOT}_{(2, 1)}\mathsf{CNOT}_{(1, 2)}$이다. 같은 항목의 (2)의 (iv)에 의해, 게이트마다 $\mathsf{CNOT}$을 $C(\mathsf{CNOT})$으로 바꾸고 자리 $(1, 2)$, $(2, 1)$을 $(1, 2, 3)$, $(1, 3, 2)$로 바꾼 회로가 $C(U_\sigma)$를 정한다. 제어 게이트의 (3)의 (i)과 [[multiply-controlled-gates|여러 큐비트로 제어하는 게이트]]의 (1)의 (iii)에 의해 $C(\mathsf{CNOT}) = C(C(\mathsf{X})) = C^2(\mathsf{X})$이다. 따라서
$$
\begin{aligned}
C(U_\sigma) = {}&C^2(\mathsf{X})_{(1, 2, 3)}\,C^2(\mathsf{X})_{(1, 3, 2)} \\
&\quad C^2(\mathsf{X})_{(1, 2, 3)}
\end{aligned}
$$
이다.

**2.** 회로
$$
\mathsf{CNOT}_{(3, 2)}\,C^2(\mathsf{X})_{(1, 2, 3)}\,\mathsf{CNOT}_{(3, 2)}
$$
를 생각하자. 여러 큐비트로 제어하는 게이트의 (1)의 (iv)에 의해 $C^2(\mathsf{X})_{(1, 2, 3)}$은 셋째 성분에 첫째와 둘째 성분의 곱을 더한다. $q = a(b + c)$로 두면 $(a, b, c)$는 차례로
$$
\begin{aligned}
&(a,\ b + c,\ c), \\
&(a,\ b + c,\ c + q), \\
&(a,\ b + q,\ c + q)
\end{aligned}
$$
로 바뀐다. 마지막 줄에서 $(b + c) + (c + q) = b + q$를 썼다. $a = 0$이면 $q = 0$이어서 $(0, b, c)$ 그대로이다. $a = 1$이면 $q = b + c$이므로 $b + q = c$, $c + q = b$이고 $(1, c, b)$이다. 곧 이 회로는 $e_{(0, b, c)}$를 그대로 두고 $e_{(1, b, c)} = e_1 \otimes e_{(b, c)}$를 $e_1 \otimes U_\sigma e_{(b, c)}$로 보낸다. 두 작용소가 모든 기준벡터에서 같은 값을 가지므로 이 회로는 $C(U_\sigma)$를 정한다.
:::

:::exercise[제어된 맞바꿈으로 두 상태벡터 견주기]
$X$가 레지스터이고 $u$, $v$가 $X$의 상태벡터이며, $U_\sigma$는 $X \times X$의 맞바꿈 사상이다. $\mathbb{Z}_2 \times X \times X$에서 $e_0 \otimes u \otimes v$에 $\mathsf{H} \otimes \mathsf{I}$, $C(U_\sigma)$, $\mathsf{H} \otimes \mathsf{I}$를 차례로 쓰고 첫째 큐비트를 기준 측정으로 잰다.

1. 결과 $0$의 확률이 $\tfrac{1}{2} + \tfrac{1}{2}|\langle u, v \rangle|^2$임을 보여라.
2. 결과 $0$의 확률이 $1$인 것은 정확히 $u$와 $v$가 전역 위상만 다를 때임을 보여라.
3. $u$와 $v$가 직교하면 이 절차를 $t$번(번마다 $u \otimes v$를 새로 받아 독립으로) 할 때 한 번도 $1$이 나오지 않을 확률은 얼마인가?
:::

:::solution
**1.** $\mathsf{H}e_0 = \tfrac{1}{\sqrt{2}}(e_0 + e_1)$이므로 첫 단계 뒤의 상태벡터는 $\tfrac{1}{\sqrt{2}}(e_0 + e_1) \otimes u \otimes v$이다. [[joint-register|합친 레지스터와 텐서곱]]의 (6)의 (i)에 의해 $U_\sigma(u \otimes v) = v \otimes u$이므로, [[controlled-gates|제어 게이트]]의 (1)에 의해 둘째 단계 뒤에는
$$
\tfrac{1}{\sqrt{2}}(e_0 \otimes u \otimes v + e_1 \otimes v \otimes u)
$$
이다. $\mathsf{H}e_0$과 $\mathsf{H}e_1 = \tfrac{1}{\sqrt{2}}(e_0 - e_1)$을 넣고 모으면 셋째 단계 뒤에는
$$
\begin{aligned}
&e_0 \otimes \tfrac{1}{2}(u \otimes v + v \otimes u) \\
&\quad + e_1 \otimes \tfrac{1}{2}(u \otimes v - v \otimes u)
\end{aligned}
$$
이다. [[partial-measurement-of-a-joint-register|일부 레지스터의 측정]]의 (1)의 (ii)에 의해 결과 $0$의 확률은 $\tfrac{1}{4}\lVert u \otimes v + v \otimes u \rVert^2$이다. 합친 레지스터와 텐서곱의 (1)의 (iii)에 의해 $\lVert u \otimes v \rVert = \lVert v \otimes u \rVert = 1$이고
$$
\begin{aligned}
\langle u \otimes v, v \otimes u \rangle &= \langle u, v \rangle\,\langle v, u \rangle \\
&= |\langle u, v \rangle|^2
\end{aligned}
$$
이다. 이 값은 실수이므로 [[norm-in-complex-inner-product-space|복소 내적공간의 노름]]의 (5)에 의해 확률은 $\tfrac{1}{4}(1 + 1 + 2|\langle u, v \rangle|^2)$, 곧 $\tfrac{1}{2} + \tfrac{1}{2}|\langle u, v \rangle|^2$이다.

**2.** 1에 의해 확률이 $1$인 것은 정확히 $|\langle u, v \rangle| = 1$일 때이고, [[quantum-state-vector|상태벡터와 전역 위상]]의 (3)의 (iii)에 의해 이것은 정확히 $u$와 $v$가 전역 위상만 다를 때이다.

**3.** 한 번에 $0$이 나올 확률이 $\tfrac{1}{2}$이므로 $t$번 모두 $0$일 확률은 $2^{-t}$이다. $1$이 한 번이라도 나오면 2에 의해 $u$와 $v$는 전역 위상만 다른 것이 아니다. $1$이 나오지 않았다는 것만으로는 두 상태벡터가 전역 위상만 다르다고 말할 수 없다.
:::

:::exercise[두 큐비트의 파울리 곱이 정하는 회전]
$t$가 실수라 하자. $\mathsf{Z} \otimes \mathsf{Z}$와 $\mathsf{X} \otimes \mathsf{X}$는 자기수반이고 제곱이 $\mathsf{I}$이므로 회전 작용소 $R_{\mathsf{Z} \otimes \mathsf{Z}}(t)$와 $R_{\mathsf{X} \otimes \mathsf{X}}(t)$가 정해진다.

1. $\mathsf{CNOT}\,(\mathsf{I} \otimes \mathsf{Z})\,\mathsf{CNOT} = \mathsf{Z} \otimes \mathsf{Z}$임을 보여라.
2. $R_{\mathsf{Z} \otimes \mathsf{Z}}(t)$를 $\mathsf{CNOT}$ $2$개와 한 큐비트 게이트 $1$개로 된 회로로 만들어라.
3. $R_{\mathsf{X} \otimes \mathsf{X}}(t)$를 $\mathsf{CNOT}$ $2$개와 한 큐비트 게이트로 된 회로로 만들어라.
4. $R_{\mathsf{X} \otimes \mathsf{X}}(\pi/2)e_{00}$을 구하여라.
:::

:::solution
**1.** $a, b \in \mathbb{Z}_2$라 하자. $e_{(a, b)}$는 $\mathsf{CNOT}$으로 $e_{(a, a+b)}$가 되고, $\mathsf{I} \otimes \mathsf{Z}$로 $(-1)^{a+b}$이 곱해지고, 다시 $\mathsf{CNOT}$으로 $(-1)^{a+b}e_{(a, b)}$가 된다. $(\mathsf{Z} \otimes \mathsf{Z})e_{(a, b)} = (-1)^a(-1)^be_{(a, b)}$이므로 두 작용소는 모든 기준벡터에서 같고, 따라서 같다.

**2.** [[one-qubit-gate-decomposition|한 큐비트 유니터리의 분해]]의 정의에서 $R_{\mathsf{I} \otimes \mathsf{Z}}(t) = \cos(t/2)\,\mathsf{I} - i\sin(t/2)\,(\mathsf{I} \otimes \mathsf{Z}) = \mathsf{I} \otimes R_z(t)$이다. $\mathsf{CNOT}$은 유니터리 사상이고 $\mathsf{CNOT}^* = \mathsf{CNOT}$이다([[controlled-gates|제어 게이트]]의 (3)의 (i)과 (2)의 (i), $\mathsf{X}^* = \mathsf{X}$). 한 큐비트 유니터리의 분해의 (1)의 (iii)을 $M = \mathsf{CNOT}$, $N = \mathsf{I} \otimes \mathsf{Z}$로 쓰면 1에 의해
$$
\begin{aligned}
&\mathsf{CNOT}\,(\mathsf{I} \otimes R_z(t))\,\mathsf{CNOT} \\
&\quad = R_{\mathsf{Z} \otimes \mathsf{Z}}(t)
\end{aligned}
$$
이다.

**3.** [[pauli-and-hadamard-operators|파울리 작용소와 아다마르 작용소]]의 (3)에 의해 $\mathsf{H}\mathsf{Z}\mathsf{H} = \mathsf{X}$이므로 $(\mathsf{H} \otimes \mathsf{H})(\mathsf{Z} \otimes \mathsf{Z})(\mathsf{H} \otimes \mathsf{H}) = \mathsf{X} \otimes \mathsf{X}$이다. $\mathsf{H} \otimes \mathsf{H}$는 자기수반인 유니터리 사상이므로 (1)의 (iii)을 한 번 더 쓰면
$$
\begin{aligned}
&R_{\mathsf{X} \otimes \mathsf{X}}(t) \\
&\quad = (\mathsf{H} \otimes \mathsf{H})\,\mathsf{CNOT} \\
&\qquad\quad (\mathsf{I} \otimes R_z(t))\,\mathsf{CNOT}\,(\mathsf{H} \otimes \mathsf{H})
\end{aligned}
$$
이다. $\mathsf{H} \otimes \mathsf{H}$는 한 큐비트 게이트 $2$개이므로 한 큐비트 게이트는 모두 $5$개이다.

**4.** 정의를 그대로 쓴다. $(\mathsf{X} \otimes \mathsf{X})e_{00} = e_{11}$이고 $\cos(\pi/4) = \sin(\pi/4) = \tfrac{1}{\sqrt{2}}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)) 답은 $\tfrac{1}{\sqrt{2}}(e_{00} - i\,e_{11})$이다.
:::

:::exercise[전역 위상까지 고려한 위상 게이트의 오차]
$t$가 $|t| \le \pi$인 실수라 하자. 절댓값이 $1$인 복소수 $\lambda$마다, $\mathsf{I}$와 $\lambda\mathsf{P}(t)$가 $\varepsilon$ 안에 있는 가장 작은 실수 $\varepsilon \ge 0$을 $\varepsilon(\lambda)$라 하자.

1. $\varepsilon(\lambda) = \max\{|1 - \lambda|,\ |1 - \lambda\exp(it)|\}$임을 보여라.
2. 모든 $\lambda$에서 $\varepsilon(\lambda) \ge 2|\sin(t/4)|$이고, $\lambda = \exp(-it/2)$에서 등호가 성립함을 보여라.
3. $\mathsf{T} = \mathsf{P}(\pi/4)$를 회로에서 빼면, 어떤 상태벡터를 넣고 어떤 사영 측정으로 재든 사건의 확률은 많아야 얼마나 달라지는가? $\lambda = 1$로 얻는 어림과 2로 얻는 어림을 견주어라.
:::

:::solution
**1.** $m$을 오른쪽의 최댓값이라 하자. $v = \alpha e_0 + \beta e_1$이 상태벡터이면 $(\mathsf{I} - \lambda\mathsf{P}(t))v = (1 - \lambda)\alpha e_0 + (1 - \lambda\exp(it))\beta e_1$이므로
$$
\begin{aligned}
&\lVert v - \lambda\mathsf{P}(t)v \rVert^2 \\
&\quad = |1 - \lambda|^2|\alpha|^2 \\
&\qquad\quad + |1 - \lambda\exp(it)|^2|\beta|^2 \\
&\quad \le m^2(|\alpha|^2 + |\beta|^2) = m^2
\end{aligned}
$$
이다. 곧 두 작용소는 $m$ 안에 있다. $v = e_0$과 $v = e_1$에서 왼쪽의 노름은 $|1 - \lambda|$와 $|1 - \lambda\exp(it)|$이므로 $m$보다 작은 $\varepsilon$ 안에는 있지 않다.

**2.** 두 수의 제곱 가운데 큰 것은 평균 이상이다. $|\mu| = 1$이면 $|1 - \mu|^2 = 2 - 2\operatorname{Re}\mu$이므로
$$
\begin{aligned}
\varepsilon(\lambda)^2 &\ge \tfrac{1}{2}|1 - \lambda|^2 \\
&\qquad + \tfrac{1}{2}|1 - \lambda\exp(it)|^2 \\
&= 2 - \operatorname{Re}\bigl(\lambda(1 + \exp(it))\bigr) \\
&\ge 2 - |1 + \exp(it)|
\end{aligned}
$$
이다. 여기서 $|\operatorname{Re} z| \le |z|$([[modulus-of-complex-number|복소수의 절댓값]]의 (6))를 썼다. $1 + \exp(it) = \exp(it/2)\bigl(\exp(-it/2) + \exp(it/2)\bigr) = 2\cos(t/2)\exp(it/2)$이고, $|t/2| \le \pi/2$이므로 $\cos(t/2) \ge 0$이다. 따라서 $|1 + \exp(it)| = 2\cos(t/2)$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해
$$
\begin{aligned}
\varepsilon(\lambda)^2 &\ge 2 - 2\cos(t/2) \\
&= 4(\sin(t/4))^2
\end{aligned}
$$
이다. 양변이 $0$ 이상이므로 첫 주장이 나온다.

$\lambda = \exp(-it/2)$이면 1의 두 수는 $|1 - \exp(-it/2)|$와 $|1 - \exp(it/2)|$이고, 둘 다 제곱이 $2 - 2\cos(t/2)$이다. 따라서 $\varepsilon(\lambda) = 2|\sin(t/4)|$이다.

**3.** 앞뒤에 다른 게이트를 이어 써도 오차는 커지지 않는다([[accumulation-of-gate-errors|게이트 오차의 누적]]의 (4)에서 다른 게이트의 오차를 $0$으로 둔다). 그러므로 같은 항목의 (5)에 의해, $\mathsf{I}$와 $\lambda\mathsf{T}$가 $\varepsilon$ 안에 있으면 모든 사건의 확률은 $\varepsilon$ 이하로 달라진다. $t = \pi/4$에서 $\lambda = 1$이면 $\varepsilon(1) = |1 - \exp(i\pi/4)| = 2\sin(\pi/8)$이고 약 $0.765$이다. $\lambda = \exp(-i\pi/8)$이면 $2\sin(\pi/16)$, 약 $0.390$이다. 확률은 $\lambda$를 곱해도 바뀌지 않으므로 작은 쪽을 써도 된다.
:::

:::exercise[세 비트의 다수결을 계산하는 회로]
$f : \mathbb{Z}_2^3 \to \mathbb{Z}_2$가 $x_1$, $x_2$, $x_3$ 가운데 둘 이상이 $1$이면 $1$, 아니면 $0$인 함수라 하자.

1. $f(x) = x_1 + (x_1 + x_2)(x_1 + x_3)$임을 보여라.
2. $U_f$를 토폴리 게이트 $1$개와 $\mathsf{CNOT}$ $5$개로 된 네 큐비트의 회로로 만들어라.
3. $\mathsf{X}$와 $\mathsf{CNOT}$만으로 된 회로는 작업 큐비트를 몇 개 쓰더라도 $U_f$를 구현하지 못함을 보여라.
:::

:::solution
**1.** $x_1 = x_2$이거나 $x_1 = x_3$이면 $(x_1 + x_2)(x_1 + x_3) = 0$이어서 오른쪽은 $x_1$이다. 이때 $x_1$과 같은 값이 둘 이상이므로 $f(x) = x_1$이다. $x_1 \ne x_2$이고 $x_1 \ne x_3$이면 곱이 $1$이어서 오른쪽은 $x_1 + 1$이다. 이때 $x_2 = x_3 = x_1 + 1$이므로 $f(x) = x_1 + 1$이다.

**2.** $(x_1, x_2, x_3, y)$에 다음을 차례로 쓴다.

- $\mathsf{CNOT}_{(1, 2)}$, $\mathsf{CNOT}_{(1, 3)}$: $(x_1,\ x_1 + x_2,\ x_1 + x_3,\ y)$가 된다.
- $C^2(\mathsf{X})_{(2, 3, 4)}$: [[multiply-controlled-gates|여러 큐비트로 제어하는 게이트]]의 (1)의 (iv)에 의해 넷째 성분이 $y + (x_1 + x_2)(x_1 + x_3)$이 된다.
- $\mathsf{CNOT}_{(1, 3)}$, $\mathsf{CNOT}_{(1, 2)}$: 둘째와 셋째 성분이 $x_2$, $x_3$으로 돌아온다.
- $\mathsf{CNOT}_{(1, 4)}$: 넷째 성분에 $x_1$이 더해져 1에 의해 $y + f(x)$가 된다.

모든 $e_{(x, y)}$가 $e_{(x, y + f(x))}$로 가므로 [[reversible-computation-of-functions|함수의 가역 계산]]의 정의에 의해 이 회로는 $U_f$를 정한다.

**3.** $N$ 큐비트에서 $\mathsf{X}_{(j)}$와 $\mathsf{CNOT}_{(j, l)}$은 $e_z$를 $e_{z'}$으로 보내고, $z'$의 성분마다 $z$의 성분 몇 개의 합에 상수를 더한 것이다. 이런 꼴의 함수를 이어 써도 같은 꼴이므로, $\mathsf{X}$와 $\mathsf{CNOT}$만으로 된 회로는 $e_z$를 $e_{\alpha(z)}$로 보내고 $\alpha$의 성분은 모두 $z$의 성분 몇 개의 합에 상수를 더한 꼴이다. 이런 함수 $g : \mathbb{Z}_2^N \to \mathbb{Z}_2$는 모든 $p, q \in \mathbb{Z}_2^N$에서
$$
g(0) + g(p) + g(q) + g(p + q) = 0
$$
을 만족한다. $g$에 들어 있는 성분 하나는 $0 + p_j + q_j + (p_j + q_j) = 0$을, 상수 $c$는 $4c = 0$을 주기 때문이다.

이 회로가 작업 큐비트 $a$개를 써서 $U_f$를 구현한다고 하자. 그러면 $e_{(x, 0)} \otimes e_0$은 $e_{(x, f(x))} \otimes e_0$으로 간다. $\alpha$의 넷째 성분을 $g$라 하면 $x$ 뒤의 성분이 모두 $0$인 $z$에서 $g(z) = f(x)$이다. $p$와 $q$를 $x$가 각각 $100$, $010$이고 나머지 성분이 $0$인 원소로 잡으면
$$
\begin{aligned}
&f(000) + f(100) \\
&\quad + f(010) + f(110) = 1
\end{aligned}
$$
이어서 위의 식에 어긋난다.
:::

:::exercise[작업 큐비트 없이는 만들 수 없는 게이트]
네 큐비트의 회로에서 게이트로 $\mathsf{X}$, $\mathsf{CNOT}$, 토폴리 게이트 $C^2(\mathsf{X})$만 쓴다고 하자. 게이트를 놓는 자리는 자유롭게 고른다.

1. 이런 게이트를 네 큐비트에 놓은 것은 $\mathbb{Z}_2^4$의 짝치환이 정하는 작용소임을 보여라.
2. 이런 게이트만으로 된 네 큐비트의 회로는 $C^3(\mathsf{X})$를 정하지 못함을 보여라.
3. 작업 큐비트를 $1$개 쓰면 토폴리 게이트 $3$개로 $C^3(\mathsf{X})$를 구현할 수 있음을 보여라.
4. 세 큐비트에서는 1이 성립하지 않음을 보여라.
:::

:::solution
**1.** 이 게이트들은 어떤 자리 $l$의 성분만, 다른 자리의 성분이 정하는 조건이 맞을 때 뒤집는다. 곧 $\varepsilon_l$을 $l$번째 성분만 $1$인 원소라 할 때, 조건이 맞는 $x$와 $x + \varepsilon_l$을 맞바꾸고 나머지를 그대로 두는 치환이다. 조건은 $x_l$에 달려 있지 않으므로 이것은 서로 겹치지 않는 쌍들의 호환의 곱이고, 쌍의 개수는 $l$이 아닌 세 자리의 값 $8$가지 가운데 조건이 맞는 것의 개수이다. $\mathsf{X}$는 조건이 없으므로 $8$쌍, $\mathsf{CNOT}$은 한 자리가 $1$이어야 하므로 $4$쌍, 토폴리 게이트는 두 자리가 모두 $1$이어야 하므로 $2$쌍이다. 모두 짝수이므로 [[sign-of-a-permutation|치환의 부호]]의 (1)과 (4)에 의해 부호가 $1$, 곧 짝치환이다.

**2.** [[quantum-register|레지스터와 상태공간]]의 (4)에 의해 $U_{\eta \circ \theta} = U_\eta U_\theta$이다. 따라서 1과 치환의 부호의 (1)에 의해 이런 회로가 정하는 작용소는 짝치환 $\theta$의 $U_\theta$이다(빈 회로이면 항등치환이고 부호는 $1$이다). [[multiply-controlled-gates|여러 큐비트로 제어하는 게이트]]의 (1)의 (iv)에 의해 $C^3(\mathsf{X}) = U_\tau$이고 $\tau$는 $1110$과 $1111$을 맞바꾸는 호환 하나이다. 치환의 부호의 (4)에 의해 $\tau$의 부호는 $-1$이다. $U_\theta = U_\tau$이면 모든 $x$에서 $e_{\theta(x)} = e_{\tau(x)}$이므로 $\theta = \tau$인데, 부호가 다르므로 이런 일은 없다.

**3.** 다섯째 큐비트를 작업 큐비트로 삼아 $C^2(\mathsf{X})_{(1, 2, 5)}$, $C^2(\mathsf{X})_{(3, 5, 4)}$, $C^2(\mathsf{X})_{(1, 2, 5)}$를 차례로 쓴다. $(x_1, x_2, x_3, x_4, 0)$의 다섯째 성분은 첫 게이트 뒤에 $x_1x_2$가 되고, 둘째 게이트가 넷째 성분을 $x_4 + x_3(x_1x_2)$로 바꾸며, 셋째 게이트가 다섯째 성분을 $x_1x_2 + x_1x_2 = 0$으로 되돌린다. 곧 모든 $x$에서 $e_x \otimes e_0$이 $C^3(\mathsf{X})e_x \otimes e_0$으로 간다. [[quantum-circuit|양자 회로와 게이트]]의 (7)의 (i)에 의해 이 회로는 $C^3(\mathsf{X})$를 구현한다.

**4.** 세 큐비트에서 $C^2(\mathsf{X})$ 자신은 $110$과 $111$을 맞바꾸는 호환 하나이므로 홀치환이다. 1에서 쌍의 개수가 짝수였던 것은 게이트가 쓰지 않는 자리가 하나 이상 남았기 때문이다.

3은 2에 어긋나지 않는다. 다섯 큐비트에서 이 회로가 정하는 치환은 짝치환이지만, 구현한다는 말은 다섯째 성분이 $0$인 기준벡터에서의 값만 요구한다.
:::
