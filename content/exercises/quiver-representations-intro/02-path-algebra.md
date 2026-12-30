---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[네모 퀴버의 경로 대수]
꼭짓점이 $1, 2, 3, 4$이고 화살표가 $a : 1 \to 2$, $b : 2 \to 4$, $c : 1 \to 3$, $d : 3 \to 4$인 퀴버를 $Q$라 하자.

1. $\dim_F FQ$와 $\dim_F FQ\varepsilon_i$($1 \le i \le 4$), $\dim_F \mathfrak{r}^k$($k \ge 1$)를 구하라.
2. $J = \{\lambda(ba - dc) : \lambda \in F\}$는 $FQ$의 양쪽 아이디얼임을 보이고 $\dim_F FQ/J$를 구하라.
3. $V$가 $Q$의 표현이라 하자. $J$의 모든 원소가 $\mathsf{M}(V)$에 $0$으로 작용하는 것은 정확히 $V_b \circ V_a = V_d \circ V_c$일 때임을 보여라.
:::

:::solution
**1.** 경로는 길이 $0$인 것이 $4$개, 화살표가 $4$개, 길이 $2$인 것이 $ba$, $dc$로 $2$개이고, $4$에서 나가는 화살표가 없으므로 더는 없다. [[path-algebra|경로 대수]]의 (3)에 의해 $\dim_F FQ = 10$이다. $FQ\varepsilon_i$는 $i$에서 시작하는 경로 전체를 기저로 가지므로(경로 대수의 (2)의 (ii)) 차원은 차례로 $5$, $2$, $2$, $1$이다. [[radical-of-the-path-algebra|경로 대수의 근기]]의 (1)의 (ii)에 의해 $\mathfrak{r}^k$는 길이가 $k$ 이상인 경로 전체를 기저로 가지므로 $\dim_F \mathfrak{r} = 6$, $\dim_F \mathfrak{r}^2 = 2$이고 $k \ge 3$이면 $\mathfrak{r}^k = \{0\}$이다.

**2.** $J$는 부분공간이다. $w = ba - dc$라 하자. $p$가 길이 $1$ 이상인 경로이면, $4$에서 나가는 화살표가 없으므로 $pw = 0$이고, $1$로 들어오는 화살표가 없으므로 $wp = 0$이다. 또 $\varepsilon_4w = w = w\varepsilon_1$이고, $i \ne 4$이면 $\varepsilon_iw = 0$, $i \ne 1$이면 $w\varepsilon_i = 0$이다. $FQ$의 원소는 경로의 일차결합이므로 모든 $x \in FQ$에서 $xw$, $wx \in J$이다. $w \ne 0$이므로 $\dim_F J = 1$이고 $\dim_F FQ/J = 9$이다.

**3.** [[representations-as-modules-over-the-path-algebra|표현은 경로 대수의 가군이다]]의 (1)에 의해 $v \in \mathsf{M}(V)$에서 $wv$는 $4$-성분이 $V_b(V_a(v_1)) - V_d(V_c(v_1))$이고 나머지 성분이 $0$인 원소이다. $v_1$은 $V_1$의 모든 원소가 될 수 있으므로 모든 $v$에서 $wv = 0$인 것은 정확히 $V_b \circ V_a = V_d \circ V_c$일 때이다. $J$의 원소는 $w$의 스칼라배이므로 이것으로 충분하다.
:::

:::exercise[비순환 퀴버의 경로 대수의 중심]
$Q$가 비순환 퀴버라 하자.

1. $z \in Z(FQ)$이면 $z = \sum_{i \in Q_0} c_i\varepsilon_i$인 $c_i \in F$가 있음을 보여라.
2. $\sum_{i \in Q_0} c_i\varepsilon_i \in Z(FQ)$인 것은 정확히 모든 화살표 $a$에서 $c_{\mathsf{s}(a)} = c_{\mathsf{t}(a)}$일 때임을 보여라.
3. $\dim_F Z(FQ)$는 $Q$의 바탕 그래프의 연결 성분의 개수임을 보여라. 특히 $Q$가 연결 퀴버이면 $Z(FQ) = \{c1 : c \in F\}$이다.
4. 고리 퀴버에서는 (1)이 성립하지 않음을 확인하라.
:::

:::solution
**1.** $\varepsilon_iz = z\varepsilon_i$이고 $i \ne j$이면 $\varepsilon_j z \varepsilon_i = z\varepsilon_j\varepsilon_i = 0$이다. $1 = \sum_{i} \varepsilon_i$이므로
$$
z = \sum_{j \in Q_0} \sum_{i \in Q_0} \varepsilon_j z \varepsilon_i = \sum_{i \in Q_0} \varepsilon_i z \varepsilon_i
$$
이다. $Q$가 비순환 퀴버이므로 [[path-algebra|경로 대수]]의 (2)의 (iii)에 의해 $\varepsilon_iz\varepsilon_i = c_i\varepsilon_i$인 $c_i \in F$가 있다.

**2.** $z = \sum_i c_i\varepsilon_i$이고 $p$가 경로이면 $zp = c_{\mathsf{t}(p)}\,p$이고 $pz = c_{\mathsf{s}(p)}\,p$이다. $z \in Z(FQ)$이면 $p$를 화살표 $a$로 두어 $c_{\mathsf{t}(a)} = c_{\mathsf{s}(a)}$를 얻는다. 거꾸로 모든 화살표에서 이 등식이 성립하면, 경로 $p$를 이루는 화살표를 따라가며 $c_{\mathsf{s}(p)} = c_{\mathsf{t}(p)}$를 얻으므로 모든 경로 $p$에서 $zp = pz$이다. 경로 전체는 $FQ$의 기저이므로 $z \in Z(FQ)$이다.

**3.** 바탕 그래프에서 이웃한 두 꼭짓점 사이에는 화살표가 있으므로, (2)의 조건은 $c$의 값이 이웃한 꼭짓점에서 같다는 것이다. 이것은 $c$가 연결 성분마다 상수라는 것과 같다. 한 연결 성분의 두 꼭짓점은 이웃한 꼭짓점을 이어 가는 길로 이어지고, 이웃한 꼭짓점은 같은 연결 성분에 속하기 때문이다. 연결 성분 $C$마다 $z_C = \sum_{i \in C} \varepsilon_i$로 두면 $Z(FQ)$의 원소는 $z_C$들의 일차결합이다. 연결 성분끼리는 서로소이므로 $z_C$들은 일차독립이고, 차원은 연결 성분의 개수이다. $Q$가 연결 퀴버이면 연결 성분은 $Q_0$ 하나이고 $z_{Q_0} = 1$이다.

**4.** 고리 퀴버의 경로 대수는 경로 대수의 (4)에 의해 가환환이므로 $Z(FQ) = FQ$이다. 화살표 $a \in Z(FQ)$는 $c\,\varepsilon_1$ 꼴이 아니다.
:::

:::exercise[경로 대수의 차원이 6인 연결 퀴버]
1. $\dim_F FQ = 6$인 연결 퀴버 $Q$를 동형인 것을 하나로 보아 모두 찾아라.
2. 찾은 퀴버들의 경로 대수는 어느 둘도 $F$-대수로서 동형이 아님을 보여라.
:::

:::solution
**1.** $\dim_F FQ$가 유한하므로 [[path-algebra|경로 대수]]의 (3)에 의해 $Q$는 비순환 퀴버이고, $n = |Q_0|$, $m = |Q_1|$이라 하고 길이가 $2$ 이상인 경로의 개수를 $l$이라 하면 $n + m + l = 6$이다. 바탕 그래프는 연결 그래프이고 변의 개수는 $m$ 이하이므로 [[edges-of-a-tree|나무의 변의 개수]]의 (4)에 의해 $m \ge n - 1$이다. 따라서 $2n - 1 \le 6$이고 $n \le 3$이다.

- $n = 1$이면 비순환 퀴버에는 고리가 없으므로 $m = l = 0$이고 차원은 $1$이다.
- $n = 2$이면 방향 있는 순환이 없으므로 화살표는 모두 한 방향이고 $l = 0$이다. $m = 4$이므로 $1 \to 2$인 화살표가 넷인 퀴버이다.
- $n = 3$이면 $m + l = 3$이고 $m \ge 2$이다.
  - $m = 2$, $l = 1$: 두 화살표가 세 꼭짓점을 이으므로 한 꼭짓점을 함께 갖고 나머지 끝은 서로 다르다. 길이 $2$인 경로가 있으므로 $1 \to 2 \to 3$과 동형이다. 이때 정말로 $l = 1$이다.
  - $m = 3$, $l = 0$: 길이 $2$인 경로가 없으므로 꼭짓점마다 화살표가 나가기만 하거나 들어오기만 한다. 두 꼭짓점 사이에 화살표가 있으면 하나는 나가기만 하고 다른 하나는 들어오기만 한다. 꼭짓점이 셋이므로 어느 둘은 같은 쪽이고, 그 둘 사이에는 화살표가 없다. 연결 퀴버이므로 나머지 한 꼭짓점이 이 둘과 모두 이어지고, 화살표 셋은 한쪽에 둘, 다른 쪽에 하나 있다. 그 꼭짓점으로 모두 들어오거나 그 꼭짓점에서 모두 나간다.

따라서 답은 넷이다.

- $1 \to 2$인 화살표가 넷인 퀴버
- $1 \to 2 \to 3$
- $1 \to 2$인 화살표가 둘, $3 \to 2$인 화살표가 하나인 퀴버
- $2 \to 1$인 화살표가 둘, $2 \to 3$인 화살표가 하나인 퀴버

**2.** [[quiver-determined-by-its-path-algebra|경로 대수가 퀴버를 정한다]]의 (3)에 의해, 비순환 퀴버에서는 경로 대수가 동형이면 퀴버가 동형이다. 네 퀴버의 $(|Q_0|, |Q_1|)$은 차례로 $(2, 4)$, $(3, 2)$, $(3, 3)$, $(3, 3)$이다. 마지막 둘에서 셋째 퀴버에는 화살표 셋이 모두 들어오는 꼭짓점이 있고 넷째 퀴버에는 없으므로 둘은 동형이 아니다. 따라서 네 퀴버는 어느 둘도 동형이 아니고 경로 대수도 그렇다.
:::

:::exercise[경로 대수의 가역원]
$Q$가 꼭짓점이 $n$개인 비순환 퀴버이고 $u \in FQ$라 하자. $u$의 $\varepsilon_i$-계수를 $c_i$로 쓰자.

1. $u$가 $FQ$의 가역원인 것은 정확히 모든 $i \in Q_0$에서 $c_i \ne 0$일 때임을 보여라.
2. $F$의 원소가 $q$개이고 $Q$의 경로가 $N$개이면 $FQ$의 가역원은 몇 개인가?
3. $Q$가 $a : 1 \to 2$, $b : 2 \to 3$인 퀴버일 때 $1 + a + b$의 역원을 구하라.
4. $Q$가 고리 퀴버이면 (1)이 성립하지 않음을 보여라.
:::

:::solution
**1.** [[radical-of-the-path-algebra|경로 대수의 근기]]의 (1)의 (i)에 의해, $x$를 $\varepsilon_i$-계수들의 열로 보내는 함수는 $FQ$에서 $F$를 $n$개 곱한 직곱으로의 환 준동형이고 $1$을 $1$로 보낸다. 가역원은 가역원으로 가므로 $u$가 가역원이면 모든 $c_i \ne 0$이다.

거꾸로 모든 $c_i \ne 0$이라 하자. $c = \sum_i c_i\varepsilon_i$는 $\sum_i c_i^{-1}\varepsilon_i$를 역원으로 갖는 가역원이다. $s = c^{-1}(u - c)$라 하면 $u = c(1 + s)$이고, $u - c \in \mathfrak{r}$이므로 $s \in \mathfrak{r}$이다. 경로 대수의 근기의 (2)의 (ii)에 의해 $\mathfrak{r}^n = \{0\}$이므로 $s^n = 0$이다. 따라서
$$
\begin{aligned}
(1 + s)\sum_{k=0}^{n-1} (-1)^k s^k &= 1 - (-1)^n s^n \\
&= 1
\end{aligned}
$$
이고, $s$의 거듭제곱끼리는 교환하므로 곱하는 순서를 바꾸어도 $1$이다. $1 + s$가 가역원이므로 $u = c(1 + s)$도 가역원이다.

**2.** $u$는 $N$개의 계수로 정해진다. $\varepsilon_i$-계수 $n$개는 $0$이 아닌 $q - 1$개 가운데서, 나머지 $N - n$개는 $q$개 가운데서 고르므로 $(q - 1)^n q^{N - n}$개이다.

**3.** $s = a + b$라 하면 $aa = bb = ab = 0$이므로 $s^2 = ba$이고 $s^3 = 0$이다. 역원은 $1 - s + s^2 = 1 - a - b + ba$이다.

**4.** 화살표가 $a$인 고리 퀴버에서 $1 + a$의 $\varepsilon_1$-계수는 $1$이다. $x \ne 0$이 $FQ$의 원소이고 $x_p \ne 0$인 경로 $p$ 가운데 가장 긴 것이 $a^k$이면($a^0 = \varepsilon_1$), $(1 + a)x$의 $a^{k+1}$-계수는 $x$의 $a^k$-계수와 같으므로 $0$이 아니다. 따라서 $(1 + a)x$는 $1$이 될 수 없고 $1 + a$는 가역원이 아니다.
:::

:::exercise[네 벡터를 옮기는 고리 퀴버의 표현]
화살표가 $a$인 고리 퀴버의 체 $F$ 위의 표현 $V$를 $V_1 = F^4$로 정하고, 표준기저 $e_1, e_2, e_3, e_4$에 대하여
$$
\begin{aligned}
V_ae_1 &= e_2, & V_ae_2 &= e_3, \\
V_ae_3 &= e_4, & V_ae_4 &= -e_3
\end{aligned}
$$
이라 하자.

1. $F = \mathbb{R}$일 때 $V$의 부분표현의 열 $0 = V^{(0)} \subseteq V^{(1)} \subseteq \cdots \subseteq V^{(m)} = V$로서 이웃한 것의 몫이 모두 단순표현인 것을 하나 찾고, $\operatorname{len} V$와 각 단순표현의 중복도를 구하라.
2. $F = \mathbb{C}$일 때 같은 물음에 답하라.
3. 두 경우에 $V$는 멱영표현인가?
:::

:::solution
**1.** $U = \operatorname{span}_{\mathbb{R}}(e_3, e_4)$는 $V_a$로 자기 자신 안으로 간다. $V_ae_3 = e_4$이고 $V_ae_4 = -e_3$이다. $f = X^2 + 1$은 실수의 근이 없는 이차식이므로 $\mathbb{R}$ 위에서 기약이다. [[simple-representations-of-a-quiver|퀴버의 단순표현]]의 (4)의 (ii)의 $V^{(f)}$에서 $X$를 곱하는 사상은 $1 + f\mathbb{R}[X]$를 $X + f\mathbb{R}[X]$로, $X + f\mathbb{R}[X]$를 $-1 + f\mathbb{R}[X]$로 보낸다. $e_3$, $e_4$를 각각 이 둘에 대응시키면 $U \cong V^{(f)}$이고 $U$는 단순표현이다.

$\operatorname{span}_{\mathbb{R}}(e_2, e_3, e_4)$도 부분표현이다. 이것을 $U$로 나눈 몫과 $V$를 이것으로 나눈 몫은 $1$차원이고, $V_ae_2 = e_3$과 $V_ae_1 = e_2$에 의해 $V_a$가 그 위에 주는 사상은 $0$이다. 따라서 두 몫은 $\mathsf{S}_1$과 동형이다. 구하는 열은
$$
\begin{aligned}
0 &\subseteq \operatorname{span}_{\mathbb{R}}(e_3, e_4) \\
&\subseteq \operatorname{span}_{\mathbb{R}}(e_2, e_3, e_4) \subseteq V
\end{aligned}
$$
이다. 퀴버의 단순표현의 (1)의 (iii)에 의해 $\operatorname{len} V = 3$, $[V : \mathsf{S}_1] = 2$, $[V : V^{(f)}] = 1$이고 다른 단순표현의 중복도는 $0$이다.

**2.** $w = e_3 - ie_4$라 하면 $V_aw = e_4 + ie_3 = iw$이다. 따라서 $\operatorname{span}_{\mathbb{C}}(w)$는 $V^{(X - i)}$와 동형인 부분표현이다. $e_4 = -i(e_3 - w)$이므로 몫 $\operatorname{span}_{\mathbb{C}}(e_3, e_4)/\operatorname{span}_{\mathbb{C}}(w)$에서 $V_a$가 주는 사상은 $e_3$의 류를 $e_4$의 류, 곧 $e_3$의 류의 $-i$배로 보낸다. 이 몫은 $V^{(X + i)}$와 동형이다. 나머지 두 몫은 (1)과 같다. 구하는 열은
$$
\begin{aligned}
0 &\subseteq \operatorname{span}_{\mathbb{C}}(w) \subseteq \operatorname{span}_{\mathbb{C}}(e_3, e_4) \\
&\subseteq \operatorname{span}_{\mathbb{C}}(e_2, e_3, e_4) \subseteq V
\end{aligned}
$$
이고 $\operatorname{len} V = 4$, $[V : \mathsf{S}_1] = 2$, $[V : V^{(X - i)}] = [V : V^{(X + i)}] = 1$이며 나머지 중복도는 $0$이다.

**3.** 둘 다 아니다. $V_a$의 어떤 거듭제곱도 $e_3$을 $0$으로 보내지 않는다. $\mathbb{C}$에서는 길이가 차원 $4$와 같지만 $[V : \mathsf{S}_1] = 2 \ne 4$이다. 그래서 퀴버의 단순표현의 (3)의 (iii)에서 중복도의 조건을 빼면 안 된다.
:::

:::exercise[회전이 놓인 두 꼭짓점의 순환]
$Q$의 꼭짓점이 $1$, $2$이고 화살표가 $a : 1 \to 2$, $b : 2 \to 1$이라 하자. $F$가 체일 때, $V_1 = V_2 = F^2$이고 $V_a$가 항등함수이며 모든 $(x, y) \in F^2$에서 $V_b(x, y) = (-y, x)$인 표현을 $V$라 하자.

1. $F = \mathbb{R}$이면 $V$는 단순표현임을 보여라.
2. $F = \mathbb{R}$이면 $\operatorname{End}_Q(V)$는 $\mathbb{R}$-대수로서 $\mathbb{C}$와 동형임을 보여라.
3. $F = \mathbb{C}$이면 $V$는 단순표현이 아님을 보여라.
:::

:::solution
$V_b$를 $R$로 쓰자. $R \circ R = -i_{F^2}$이다.

**1.** $U$가 $V$의 부분표현이면 $a$의 조건은 $U_1 \subseteq U_2$이고 $b$의 조건은 $R(U_2) \subseteq U_1$이다. $R$은 단사이므로 $\dim_{\mathbb{R}} U_2 \le \dim_{\mathbb{R}} U_1$이고, 따라서 $U_1 = U_2$이며 $R(U_1) \subseteq U_1$이다. $U_1$의 차원이 $1$이라면 $0$이 아닌 $v \in U_1$과 $c \in \mathbb{R}$에서 $Rv = cv$이고, $-v = R(Rv) = c^2v$이므로 $c^2 = -1$이다. 이런 실수는 없다. 그러므로 $U_1 = U_2$는 $\{0\}$이거나 $\mathbb{R}^2$이고, 부분표현은 $0$과 $V$뿐이다.

**2.** $(g_1, g_2)$가 자기준동형인 조건은 $a$에서 $g_1 = g_2$, $b$에서 $g_1 \circ R = R \circ g_2$이다. 따라서 $\operatorname{End}_Q(V)$의 원소는 $R$과 교환하는 $g$로 만든 $(g, g)$이다. $g(1, 0) = (\alpha, \beta)$라 하면 $g(0, 1) = g(R(1, 0)) = R(\alpha, \beta) = (-\beta, \alpha)$이므로 $g = \alpha\,i_{\mathbb{R}^2} + \beta R$이다. 거꾸로 이런 $g$는 모두 $R$과 교환한다. $R \circ R = -i_{\mathbb{R}^2}$이므로 $\alpha + \beta i$를 $\alpha\,i_{\mathbb{R}^2} + \beta R$이 주는 자기준동형으로 보내는 함수는 합과 곱과 $1$을 보존하는 $\mathbb{R}$-선형인 전단사 $\mathbb{C} \to \operatorname{End}_Q(V)$이다.

**3.** $v = (1, -i)$라 하면 $Rv = (i, 1) = iv$이다. $U_1 = U_2 = \operatorname{span}_{\mathbb{C}}(v)$로 두면 $V_a(U_1) = U_2$이고 $V_b(U_2) \subseteq U_1$이므로 $U$는 $0$도 $V$도 아닌 부분표현이다.
:::
