---
written_by: Claude
status: reviewed
sources:
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 7.4.1, p.24 — 문제 '짧은 완전열을 반사하기'의 1, 2와 같은 대상(짧은 완전열에 싱크의 반사 함자를 쓴 열)"
  - ref: krause-quivers-reflection-functors
    loc: "Lemma 4.4.1의 (1), p.15 — 문제 '사영표현의 차원벡터를 단사표현으로 옮기기'의 1과 같은 등식(c(dim P(i)) = −dim I(i))"
added: 2026-12-30
---

:::exercise[허용 순서를 모두 찾기]
1. 화살표가 $1 \to 2$, $1 \to 3$, $2 \to 4$, $3 \to 4$인 퀴버의 허용 순서를 모두 적어라.
2. $1 \to 2 \leftarrow 3 \to 4$의 허용 순서를 모두 적어라.
3. $Q$가 꼭짓점이 $n \ge 1$개인 비순환 퀴버라 하자. $Q$의 허용 순서가 하나뿐인 것은 정확히 $Q$에 길이가 $n - 1$인 경로가 있을 때임을 보여라.
:::

:::solution
[[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 진술을 "순서의 (2)"처럼 인용한다. 순서의 (2)의 (i)에 의해, 허용 순서는 화살표마다 끝점이 시작점보다 앞에 오도록 꼭짓점을 늘어놓은 것이다.

**1.** $4$가 $2$, $3$보다 앞에, $2$와 $3$이 $1$보다 앞에 와야 한다. $4$가 맨 앞, $1$이 맨 뒤이고 $2$와 $3$의 순서는 아무래도 된다. 따라서 $4, 2, 3, 1$과 $4, 3, 2, 1$의 둘이다.

**2.** 조건은 $2$가 $1$과 $3$보다 앞에, $4$가 $3$보다 앞에 오는 것이다. 맨 앞은 $2$이거나 $4$이다.

- $2$가 맨 앞이면 나머지 $1, 3, 4$에서 $4$가 $3$보다 앞이기만 하면 된다. $2, 1, 4, 3$과 $2, 4, 1, 3$과 $2, 4, 3, 1$이다.
- $4$가 맨 앞이면 나머지 $1, 2, 3$에서 $2$가 맨 앞이다. $4, 2, 1, 3$과 $4, 2, 3, 1$이다.

모두 다섯 개이다.

**3.** *길이가 $n - 1$인 경로가 있을 때.* 그 경로가 차례로 지나는 꼭짓점을 $k_0, k_1, \dots, k_{n-1}$이라 하자. $l < m$이고 $k_l = k_m$이면 그 사이의 화살표들이 방향 있는 순환이 되어([[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 (1)의 (ii)) 비순환이라는 데 어긋난다. 그러므로 $n$개의 꼭짓점이 모두 다르고 $Q$의 꼭짓점 전체이다. $k_{m-1}$에서 $k_m$으로 가는 화살표가 있으므로 허용 순서에서는 $k_m$이 $k_{m-1}$보다 앞에 온다. 따라서 허용 순서는 $k_{n-1}, \dots, k_1, k_0$일 수밖에 없고, 순서의 (2)의 (ii)에 의해 허용 순서는 있다.

*허용 순서가 하나뿐일 때.* 그것을 $i_1, \dots, i_n$이라 하고 $1 \le m < n$이라 하자. $i_m$과 $i_{m+1}$만 서로 바꾼 열은 허용 순서가 아니므로, 끝점이 시작점보다 앞에 오지 않는 화살표가 있다. 두 열에서 앞뒤가 달라진 꼭짓점의 쌍은 $i_m$, $i_{m+1}$뿐이므로 이 화살표는 그 둘 사이의 것이고, 처음 열에서는 조건을 지키므로 $i_{m+1}$에서 $i_m$으로 간다. 이런 화살표를 $m = n - 1, \dots, 1$의 차례로 이으면 $i_n$에서 $i_1$로 가는 길이 $n - 1$인 경로이다. $n = 1$이면 바꿀 것이 없고, 길이 $0$인 경로가 있다.
:::

:::exercise[한 번 반사해서 나누기]
$1 \to 3 \leftarrow 2$의 화살표를 $a : 1 \to 3$, $b : 2 \to 3$이라 하자. $V_1 = F^2$, $V_2 = F$, $V_3 = F^3$이고 $V_a$, $V_b$가 행렬
$$
\begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad
\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}
$$
이 정하는 선형사상인 표현 $V$를 생각하자.

1. $\operatorname{Ker} \xi_{V,3}$을 구하고, $\mathcal{R}_3^+V$를 직기약 표현의 직합으로 나누어라.
2. 1의 결과를 $\mathcal{R}_3^-$로 되돌려 $V$를 직기약 표현의 직합으로 나누어라.
3. 2의 직합인자를 $V$의 부분표현으로 직접 적어라.
:::

:::solution
**1.** $\xi_{V,3}(x, y) = V_ax + V_by = (x_1 + y,\ x_2 + y,\ 0)$이다($x = (x_1, x_2) \in F^2$, $y \in F$). 핵은 $u = ((1, 1), -1)$이 생성하는 $1$차원 공간이고 상은 $2$차원이다.

따라서 $W = \mathcal{R}_3^+V$는 $1 \leftarrow 3 \to 2$의 표현으로서 $W_1 = F^2$, $W_2 = F$, $W_3 = Fu$이고, $u$는 $1$에서 $(1, 1)$로, $2$에서 $-1$로 간다. 부분표현 $X$, $Y$를
$$
\begin{aligned}
&X_1 = F(1, 1),\ X_2 = F,\ X_3 = Fu, \\
&Y_1 = F(1, 0),\ Y_2 = Y_3 = \{0\}
\end{aligned}
$$
으로 두면 꼭짓점마다 두 공간의 내부 직합이므로 $W \cong X \oplus Y$이다([[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (2)의 (i)). $Y \cong \mathsf{S}_1$이다. $X$는 세 공간이 $1$차원이고 두 사상이 $0$이 아니므로, 자기준동형 $(f_1, f_2, f_3)$은 상수 셋이고 $f_1 = f_3 = f_2$이다. 자기준동형이 상수배뿐이므로 [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 $X$는 직기약 표현이다.

**2.** $\dim_F(V_3/\operatorname{Ran} \xi_{V,3}) = 3 - 2 = 1$이므로 [[reflection-functors-are-almost-inverse|두 반사 함자의 합성]]의 (3)의 (i)과 [[reflection-functor|반사 함자]]의 (2)에 의해
$$
V \cong \mathcal{R}_3^-X \oplus \mathcal{R}_3^-Y \oplus \mathsf{S}_3
$$
이다. $X$와 $Y$는 $\mathsf{S}_3$과 동형이 아닌 직기약 표현이므로 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (1)에 의해 $\mathcal{R}_3^-X$와 $\mathcal{R}_3^-Y$는 직기약 표현이고, 차원벡터는 $s_3(1, 1, 1) = (1, 1, 1)$과 $s_3(1, 0, 0) = (1, 0, 1)$이다.

**3.** 다음 세 부분표현이다. 각 줄에 꼭짓점 $1$, $2$, $3$의 공간을 차례로 적는다.
$$
\begin{gathered}
F(1, 1), \quad F, \quad F(1, 1, 0) \\
F(1, 0), \quad \{0\}, \quad F(1, 0, 0) \\
\{0\}, \quad \{0\}, \quad F(0, 0, 1)
\end{gathered}
$$
$V_a(1, 1) = (1, 1, 0) = V_b(1)$이고 $V_a(1, 0) = (1, 0, 0)$이므로 모두 부분표현이고, 꼭짓점마다 내부 직합이다. 차원벡터는 $(1, 1, 1)$, $(1, 0, 1)$, $(0, 0, 1)$로 2와 맞는다. 처음 둘은 차원이 $1$인 공간 사이의 사상이 모두 $0$이 아니므로 1의 $X$와 같은 까닭으로 직기약이다.
:::

:::exercise[차원벡터에서 행렬 만들기]
화살표가 $a : 1 \to 4$, $b : 2 \to 4$, $c : 4 \to 3$인 퀴버 $Q$와 $x = (1, 1, 1, 2)$를 생각하자.

1. 허용 순서 $3, 4, 1, 2$를 되풀이한 싱크의 열을 따라 $x$를 반사해, 차원벡터가 $x$인 직기약 표현이 있는지 판정하라.
2. 있으면 그 표현을 행렬 세 개로 적어라.
3. 2의 표현에서 $c$의 행렬만 $\begin{pmatrix} 1 & 0 \end{pmatrix}$으로 바꾸면 여전히 직기약 표현인가?
:::

:::solution
**1.** [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (1)로 계산한다. $s_3$은 $x_3$을 $-x_3 + x_4$로, $s_4$는 $x_4$를 $-x_4 + x_1 + x_2 + x_3$으로, $s_1$과 $s_2$는 $x_1$과 $x_2$를 $-x_1 + x_4$와 $-x_2 + x_4$로 바꾼다.

| $t$ | $j_t$ | $x^{[t]}$ |
|---|---|---|
| $1$ | $3$ | $(1, 1, 1, 2)$ |
| $2$ | $4$ | $(1, 1, 1, 1)$ |
| $3$ | $1$ | $(0, 1, 1, 1)$ |
| $4$ | $2$ | $(0, 0, 1, 1)$ |
| $5$ | $3$ | $(0, 0, 0, 1)$ |
| $6$ | $4$ | $(0, 0, 0, -1)$ |

$x^{[5]} = e_4$이고 $j_6 = 4$이므로 [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (iv)에 의해 차원벡터가 $x$인 직기약 표현
$$
\mathcal{R}_3^-\mathcal{R}_4^-\mathcal{R}_1^-\mathcal{R}_2^-\mathcal{R}_3^-\,\mathsf{S}_4
$$
가 있다. 같은 정리의 (3)의 (iii)에 의해 그런 표현은 모두 동형이다.

**2.** $Q^{[5]}$는 $Q$에서 $c$만 뒤집은 퀴버이다. $\mathsf{S}_4$에서 출발한다.

- $\mathcal{R}_3^-$, $\mathcal{R}_2^-$, $\mathcal{R}_1^-$: 차례로 $3$, $2$, $1$이 소스이고, 그 꼭짓점의 공간은 $\{0\}$, 나가는 공간은 $F$이다. 그래서 $F$가 하나씩 생기고, $4$에서 나가는 세 화살표에 항등함수가 놓인다.
- $\mathcal{R}_4^-$: $4$에서 나가는 공간은 $F^3$이고 $\zeta(v) = (v, v, v)$이므로 새 공간은 $F^3/F(1, 1, 1)$이다. $1$, $2$의 첫 두 표준기저벡터의 상을 기저로 하면 $3$에서 오는 셋째의 상은 $(-1, -1)$이다.
- $\mathcal{R}_3^-$: 이제 $3$에서 나가는 화살표는 $3 \to 4$ 하나이고 $\zeta$의 상은 $F(-1, -1) = F(1, 1)$이다. 새 공간은 $F^2/F(1, 1)$이고, $(s, t)$의 류를 $s - t$로 읽으면 $F$와 동형이다.

따라서 $V_a$, $V_b$, $V_c$의 행렬은
$$
\begin{pmatrix} 1 \\ 0 \end{pmatrix}, \quad
\begin{pmatrix} 0 \\ 1 \end{pmatrix}, \quad
\begin{pmatrix} 1 & -1 \end{pmatrix}
$$
이다. 자기준동형의 $4$-성분은 두 상 $F(1, 0)$, $F(0, 1)$과 핵 $F(1, 1)$을 보존해야 하므로 상수배이고, 이것으로 나머지 성분도 정해지므로 자기준동형은 상수배뿐이다. 직접 보아도 직기약이다.

**3.** 아니다. 꼭짓점 $1, 2, 3, 4$의 차례로
$$
\begin{gathered}
F, \quad \{0\}, \quad F, \quad F(1, 0) \\
\{0\}, \quad F, \quad \{0\}, \quad F(0, 1)
\end{gathered}
$$
인 두 묶음은 부분표현이다. $V_a(1) = (1, 0)$, $V_b(1) = (0, 1)$이고 새 $V_c$가 $(0, 1)$을 $0$으로 보내기 때문이다. 표현은 영표현이 아닌 이 둘의 내부 직합이므로 직기약이 아니다. 핵이 앞의 두 직선 가운데 하나와 겹치면 나뉜다.
:::

:::exercise[짧은 완전열을 반사하기]
$i$가 퀴버 $Q$의 싱크이고
$$
0 \to V' \xrightarrow{\ f\ } V \xrightarrow{\ g\ } V'' \to 0
$$
이 표현의 짧은 완전열이라 하자. 이 열에 $\mathcal{R}_i^+$를 쓴 열
$$
0 \to \mathcal{R}_i^+V' \to \mathcal{R}_i^+V \to \mathcal{R}_i^+V'' \to 0
$$
을 (＊)라 하자.

1. $\mathcal{R}_i^+f$는 단사이고 $\operatorname{Ran} \mathcal{R}_i^+f = \operatorname{Ker} \mathcal{R}_i^+g$임을 보여라. $\xi_{V',i}$가 전사이면 (＊)가 짧은 완전열임을 보여라.
2. 세 표현이 유한차원이고 $m'$, $m$, $m''$이 차례로 $V'$, $V$, $V''$에서 구한 $\dim_F(V_i/\operatorname{Ran} \xi_{V,i})$라 하자. (＊)가 짧은 완전열인 것은 정확히 $m = m' + m''$일 때임을 보여라.
3. $1 \to 3 \leftarrow 2$와 $i = 3$에서, $\xi_{V',3}$이 전사가 아닌데 (＊)가 짧은 완전열인 예와 그렇지 않은 예를 하나씩 들어라.
:::

:::solution
$\xi' = \xi_{V',i}$, $\xi = \xi_{V,i}$, $\xi'' = \xi_{V'',i}$로 쓴다. [[reflection-functor|반사 함자]]의 (1)의 (i)에 의해 $\xi \circ f_i^{\mathrm{in}} = f_i \circ \xi'$이고 $\xi'' \circ g_i^{\mathrm{in}} = g_i \circ \xi$이다.

**1.** $j \ne i$에서는 (＊)의 성분이 처음 열의 것과 같으므로 $i$에서만 보면 된다. $f_i^{\mathrm{in}}$과 $g_i^{\mathrm{in}}$은 화살표마다 $f_{\mathsf{s}(a)}$, $g_{\mathsf{s}(a)}$를 쓰는 것이고 화살표는 유한 개이므로, $f_i^{\mathrm{in}}$은 단사, $g_i^{\mathrm{in}}$은 전사이고 $\operatorname{Ran} f_i^{\mathrm{in}} = \operatorname{Ker} g_i^{\mathrm{in}}$이다. (＊)의 $i$-성분은 이것들을 $\operatorname{Ker} \xi'$, $\operatorname{Ker} \xi$, $\operatorname{Ker} \xi''$으로 제한한 것이다.

*단사.* 단사인 사상의 제한이다.

*가운데.* $g_i^{\mathrm{in}} \circ f_i^{\mathrm{in}} = 0$이므로 상은 핵에 포함된다. $x \in \operatorname{Ker} \xi$이고 $g_i^{\mathrm{in}}(x) = 0$이면 $x = f_i^{\mathrm{in}}(x')$인 $x'$이 있다. $f_i(\xi'(x')) = \xi(x) = 0$이고 $f_i$가 단사이므로 $x' \in \operatorname{Ker} \xi'$이다.

*전사.* $\xi'$이 전사라 하고 $x'' \in \operatorname{Ker} \xi''$이라 하자. $g_i^{\mathrm{in}}(x) = x''$인 $x$를 잡으면 $g_i(\xi(x)) = \xi''(x'') = 0$이므로 $\xi(x) = f_i(v')$인 $v' \in V'_i$가 있고, $v' = \xi'(y')$인 $y'$이 있다. $x - f_i^{\mathrm{in}}(y')$은
$$
\begin{aligned}
&\xi\bigl(x - f_i^{\mathrm{in}}(y')\bigr) \\
&\quad = f_i(v') - f_i(\xi'(y')) = 0
\end{aligned}
$$
이므로 $\operatorname{Ker} \xi$에 속하고, $g_i^{\mathrm{in}}$으로 $x''$에 간다.

**2.** 1의 앞부분에는 가정이 쓰이지 않았으므로, (＊)가 짧은 완전열인 것은 정확히 $\operatorname{Ker} \xi \to \operatorname{Ker} \xi''$이 전사일 때이다. 이 사상의 핵은 $\operatorname{Ker} \xi'$과 동형이므로, [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)과 (4)의 (iii)에 의해 이것은 정확히
$$
\begin{aligned}
&\dim_F \operatorname{Ker} \xi \\
&= \dim_F \operatorname{Ker} \xi' + \dim_F \operatorname{Ker} \xi''
\end{aligned}
$$
일 때이다. 다시 차원 정리에 의해
$$
\begin{aligned}
&\dim_F \operatorname{Ker} \xi \\
&= \dim_F V_i^{\mathrm{in}} - \dim_F V_i + m
\end{aligned}
$$
이고 $V'$, $V''$에서도 같다. $\dim_F V_i^{\mathrm{in}}$과 $\dim_F V_i$는 완전열에서 더해지므로, 위의 등식은 $m = m' + m''$과 같다.

**3.** *완전한 예.* $V' = \mathsf{S}_3$, $V'' = \mathsf{S}_1$, $V = \mathsf{S}_3 \oplus \mathsf{S}_1$이고 두 사상이 포함과 사영인 열이다. $V_1$에서 $V_3$으로 가는 사상이 영사상이므로 $m' = 1$, $m = 1$이고, $V''_3 = \{0\}$이므로 $m'' = 0$이다.

*완전하지 않은 예.* $V$를 $V_1 = V_2 = V_3 = F$이고 두 사상이 항등함수인 표현이라 하고, $V'$을 $3$에서 $F$이고 다른 꼭짓점에서 $\{0\}$인 부분표현, $V'' = V/V'$이라 하자. $V' \cong \mathsf{S}_3$이므로 $m' = 1$인데 $\xi$가 전사이므로 $m = 0$이다. $m \ne m' + m''$이다. 실제로 $\operatorname{Ker} \xi$는 $1$차원, $\operatorname{Ker} \xi''$은 $F \oplus F$로 $2$차원이다.
:::

:::exercise[화살표가 m개인 퀴버]
$m \ge 2$이고 $Q$가 꼭짓점 $1$, $2$와 $1$에서 $2$로 가는 화살표 $m$개로 된 퀴버라 하자. 정수의 열을 $d_0 = 0$, $d_1 = 1$, $d_{k+1} = m d_k - d_{k-1}$($k \ge 1$)로 정한다.

1. 모든 $k \ge 0$에서 $d_{k+1} > d_k$이고
   $$
   d_k^2 + d_{k+1}^2 - m\,d_kd_{k+1} = 1
   $$
   임을 보여라.
2. 모든 $k \ge 0$에 대하여, 차원벡터가 $(d_k, d_{k+1})$인 직기약 표현이 있고 그런 표현은 모두 동형이며 자기준동형은 상수배뿐임을 보여라.
3. $m = 3$, $k = 2$일 때 2의 결과를 행렬의 말로 적어라.
4. $m = 1$이면 1과 2의 어디가 깨지는가?
:::

:::solution
**1.** $k$에 대한 귀납법이다. $k = 0$이면 $1 > 0$이고 $0 + 1 - 0 = 1$이다. $k \ge 1$이고 $k - 1$에서 성립한다고 하자. $d_k > d_{k-1} \ge 0$이고 $m \ge 2$이므로
$$
\begin{aligned}
d_{k+1} - d_k &= (m - 1)d_k - d_{k-1} \\
&\ge d_k - d_{k-1} > 0
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&d_k^2 + d_{k+1}^2 - m\,d_kd_{k+1} \\
&= d_k^2 + d_{k+1}(d_{k+1} - m d_k) \\
&= d_k^2 - (m d_k - d_{k-1})d_{k-1} \\
&= d_{k-1}^2 + d_k^2 - m\,d_{k-1}d_k = 1
\end{aligned}
$$
이다.

**2.** $Q$의 허용 순서는 $2, 1$이다. 이것을 되풀이한 열 $j_1, j_2, \dots = 2, 1, 2, 1, \dots$은 [[sinks-sources-and-admissible-orderings|퀴버의 허용 순서]]의 (3)의 (i)에 의해 싱크의 열이다. [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (1)에 의해
$$
\begin{aligned}
s_2(x_1, x_2) &= (x_1,\ m x_1 - x_2), \\
s_1(x_1, x_2) &= (m x_2 - x_1,\ x_2)
\end{aligned}
$$
이다. $x = (d_k, d_{k+1})$이라 하자. $0 \le t \le k$일 때
$$
x^{[t]} =
\begin{cases}
(d_{k-t},\ d_{k-t+1}) & t\text{가 짝수} \\
(d_{k-t+1},\ d_{k-t}) & t\text{가 홀수}
\end{cases}
$$
이다. $t = 0$이면 맞고, $t < k$에서 맞으면 다음 반사는 큰 쪽 $d_{k-t+1}$을 $m d_{k-t} - d_{k-t+1} = d_{k-t-1}$로 바꾸므로 $t + 1$에서도 맞다.

그러므로 $x^{[0]}, \dots, x^{[k]}$는 모두 $0$ 이상이다. $k$가 짝수이면 $x^{[k]} = (0, 1) = e_2$이고 $j_{k+1} = 2$이며, $k$가 홀수이면 $x^{[k]} = (1, 0) = e_1$이고 $j_{k+1} = 1$이다. 어느 쪽이든 $x^{[k]} = e_{j_{k+1}}$이고 $x^{[k+1]} = -e_{j_{k+1}}$이다.

[[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (iv)를 $t = k + 1$에 쓰면 차원벡터가 $x$인 직기약 표현이 있다. $x^{[k+1]} \ge 0$이 아니므로 그 (3)의 (iii)에 의해 그런 표현은 모두 동형이고, (3)의 (ii)에 의해 $V^{[k+1]} = 0$이다. 따라서 [[reflection-functors-preserve-hom|반사 함자와 사상의 공간]]의 (5)에 의해 자기준동형은 상수배뿐이다.

**3.** $m = 3$이면 $d_0, d_1, d_2, d_3$은 $0, 1, 3, 8$이다. 차원벡터가 $(3, 8)$인 표현은 $8 \times 3$ 행렬 세 개의 묶음이므로 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (5)에 의해 다음과 같이 읽힌다. $8 \times 3$ 행렬의 세 묶음 $(A, B, C)$로서, $8 \times 8$ 가역행렬 $P$와 $3 \times 3$ 가역행렬 $R$로 $(PAR, PBR, PCR)$을 만들어도 두 토막으로 함께 나눌 수 없는 것이 있다. 그런 두 묶음은 언제나 이런 $P$와 $R$로 서로 옮겨진다.

**4.** $m = 1$이면 열은 $0, 1, 1, 0, -1, \dots$이다. $d_2 = d_1$이므로 1의 부등식이 $k = 1$에서 깨진다. 등식은 귀납법에 $m \ge 2$를 쓰지 않았으므로 여전히 성립한다. 2는 $k = 0, 1, 2$의 $(0, 1)$, $(1, 1)$, $(1, 0)$까지는 말이 되지만, $k = 3$의 $(0, -1)$은 차원벡터가 아니다.
:::

:::exercise[사영표현의 차원벡터를 단사표현으로 옮기기]
$Q$가 비순환 퀴버이고 $i_1, \dots, i_n$이 허용 순서, $c = s_{i_n} \circ \cdots \circ s_{i_1}$이라 하자.

1. 모든 꼭짓점 $i$에서 $c(\underline{\dim}\,\mathsf{P}_i) = -\underline{\dim}\,\mathsf{I}_i$임을 보여라.
2. 화살표가 $1 \to 2$, $1 \to 3$, $2 \to 4$, $3 \to 4$인 퀴버에서 네 $\underline{\dim}\,\mathsf{P}_i$와 네 $\underline{\dim}\,\mathsf{I}_i$를 구하라.
3. 반사를 하나도 계산하지 않고, 1과 2로 2의 퀴버의 $c(x_1, x_2, x_3, x_4)$를 구하라.
4. 3으로 $\mathcal{C}^+\mathsf{S}_1$의 차원벡터를 구하라.
:::

:::solution
[[coxeter-functors|콕세터 함자]]의 진술을 "콕세터의 (2)"처럼 인용한다.

**1.** $i = i_k$라 하자. 콕세터의 (6)과 (2)에 의해
$$
\underline{\dim}\,\mathsf{P}_i = (s_{i_1} \circ \cdots \circ s_{i_{k-1}})(e_{i_k})
$$
이다. 반사는 두 번 쓰면 항등함수이므로([[reflections-on-dimension-vectors|차원벡터의 반사]]의 (2)의 (i)) $c$의 앞쪽 $k - 1$개의 반사가 지워지고, 같은 (2)의 (i)의 $s_i(e_i) = -e_i$로
$$
\begin{aligned}
c(\underline{\dim}\,\mathsf{P}_i) &= (s_{i_n} \circ \cdots \circ s_{i_k})(e_{i_k}) \\
&= -(s_{i_n} \circ \cdots \circ s_{i_{k+1}})(e_{i_k}) \\
&= -\underline{\dim}\,\mathsf{I}_i
\end{aligned}
$$
이다. 마지막 등호는 다시 콕세터의 (2)와 (6)이다.

**2.** [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (1)의 (ii)에 의해 $\mathsf{P}_i$의 $j$에서의 차원은 $i$에서 $j$로 가는 경로의 개수이고, [[injective-representations-of-a-quiver|퀴버의 단사표현]]의 (2)에 의해 $\mathsf{I}_i$의 $j$에서의 차원은 $j$에서 $i$로 가는 경로의 개수이다. $1$에서 $4$로 가는 경로만 두 개이고 나머지는 많아야 하나이다.

| $i$ | $\underline{\dim}\,\mathsf{P}_i$ | $\underline{\dim}\,\mathsf{I}_i$ |
|---|---|---|
| $1$ | $(1, 1, 1, 2)$ | $(1, 0, 0, 0)$ |
| $2$ | $(0, 1, 0, 1)$ | $(1, 1, 0, 0)$ |
| $3$ | $(0, 0, 1, 1)$ | $(1, 0, 1, 0)$ |
| $4$ | $(0, 0, 0, 1)$ | $(2, 1, 1, 1)$ |

**3.** $p_i = \underline{\dim}\,\mathsf{P}_i$로 쓰면
$$
\begin{gathered}
e_1 = p_1 - p_2 - p_3, \quad e_2 = p_2 - p_4, \\
e_3 = p_3 - p_4, \quad e_4 = p_4
\end{gathered}
$$
이다. $c$는 합과 정수배를 보존하므로 1에 의해
$$
\begin{aligned}
c(e_1) &= -(1, 0, 0, 0) + (1, 1, 0, 0) \\
&\quad + (1, 0, 1, 0) = (1, 1, 1, 0), \\
c(e_2) &= -(1, 1, 0, 0) + (2, 1, 1, 1) \\
&= (1, 0, 1, 1), \\
c(e_3) &= -(1, 0, 1, 0) + (2, 1, 1, 1) \\
&= (1, 1, 0, 1), \\
c(e_4) &= (-2, -1, -1, -1)
\end{aligned}
$$
이다. 따라서 $c(x)$의 네 좌표는 차례로
$$
\begin{gathered}
x_1 + x_2 + x_3 - 2x_4, \\
x_1 + x_3 - x_4, \\
x_1 + x_2 - x_4, \\
x_2 + x_3 - x_4
\end{gathered}
$$
이다.

**4.** $\mathsf{S}_1$은 직기약 표현이고 $c(e_1) = (1, 1, 1, 0) \ge 0$이므로 콕세터의 (3)의 (바)와 (마)에 의해 $\underline{\dim}\,\mathcal{C}^+\mathsf{S}_1 = (1, 1, 1, 0)$이다.
:::

:::exercise[끝내 단순표현에 이르지 않는 표현]
화살표가 $a : 1 \to 2$, $b : 1 \to 3$, $c : 2 \to 4$, $d : 3 \to 4$인 퀴버 $Q$를 생각하자. $\lambda \in F$에 대하여 $W_\lambda$를, 네 공간이 모두 $F$이고 $a$, $b$, $c$에는 항등함수, $d$에는 $\lambda$를 곱하는 사상이 놓인 표현이라 하자.

1. $\operatorname{End}_Q(W_\lambda) = \{t\,1 : t \in F\}$이고($1$은 항등사상), $\lambda \ne \mu$이면 $W_\lambda$와 $W_\mu$가 동형이 아님을 보여라.
2. $j_1, \dots, j_T$가 $Q$의 어떤 싱크의 열이든 $W_\lambda$를 그 열을 따라 반사한 표현은 영표현이 아님을 보여라.
3. $\dim_F \operatorname{Ext}^1_Q(W_\lambda, W_\lambda)$를 구하라.
4. [[reflection-functors-preserve-hom|반사 함자와 사상의 공간]]의 (5)의 역과, [[reflection-functors-and-indecomposables|반사 함자와 직기약 표현]]의 (3)의 (iii)에서 "(ii)의 경우에"를 뺀 말은 각각 참인가?
:::

:::solution
**1.** 사상 $f : W_\lambda \to W_\mu$는 네 상수 $f_1, f_2, f_3, f_4$이고 조건은
$$
\begin{gathered}
f_1 = f_2, \quad f_1 = f_3, \quad f_2 = f_4, \\
\mu f_3 = f_4\lambda
\end{gathered}
$$
이다. 곧 네 상수가 모두 같은 수 $t$이고 $(\mu - \lambda)t = 0$이다. $\lambda = \mu$이면 $t$는 아무 원소나 되므로 자기준동형은 정확히 상수배이다. $\lambda \ne \mu$이면 $t = 0$이므로 사상은 영 사상뿐이고 두 표현은 동형이 아니다.

**2.** 1과 [[indecomposable-module|직기약가군과 직기약 표현]]의 (6)에 의해 $W_\lambda$는 직기약 표현이다. 차원벡터는 $x = (1, 1, 1, 1)$이고, 꼭짓점마다 붙은 화살표가 둘이며 다른 끝점은 서로 다르므로 [[reflections-on-dimension-vectors|차원벡터의 반사]]의 (1)에 의해 모든 $i$에서 $s_i(x)_i = -1 + 1 + 1 = 1$이다. 곧 $s_i(x) = x$이고, 모든 $t$에서 $x^{[t]} = x \ge 0$이다. 반사 함자와 직기약 표현의 (3)의 (i)에 의해 반사한 표현은 영표현이 아니다.

**3.** [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (2)에서 오른쪽은 $4 - 4 = 0$이므로 $\operatorname{Ext}^1_Q(W_\lambda, W_\lambda)$의 차원은 $\operatorname{End}_Q(W_\lambda)$의 차원과 같은 $1$이다.

**4.** 둘 다 거짓이다. $W_\lambda$는 자기준동형이 상수배뿐인 직기약 표현이지만 2에 의해 어떤 싱크의 열로도 영표현이 되지 않으므로 앞의 역은 거짓이다. $W_0$과 $W_1$은 차원벡터가 같은 직기약 표현이지만 동형이 아니므로 뒤의 말도 거짓이다. 차원벡터가 표현을 정하는 것은 반사를 따라 단순표현까지 내려갈 수 있을 때이다.
:::
