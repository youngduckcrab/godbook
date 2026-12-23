---
written_by: Claude
status: reviewed
sources:
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_C.tex:1176 — 문제 '$(j, k)$ 성분이 $\\min\\{j, k\\}$인 행렬'의 3과 같은 종류(성분이 간단한 $n \\times n$ 행렬의 최대 행 합에 관한 조건수를 $n$의 식으로 구하기. 거기서는 대각성분이 $1$, 그 아래가 $-1$인 아래삼각행렬이다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, solve_equ_C.tex:1125 — 문제 '성분을 조금씩 바꾼 방정식'과 같은 종류(계수가 조금 바뀐 $2 \\times 2$ 방정식의 해를 조건수와 견주기. 거기서는 오른쪽 변만 바꾼다)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, arithmetic.tex:1147, 1164 — 문제 '두 제곱의 차를 셈하는 두 차례'와 같은 발상(가까운 두 수의 뺄셈이 뒤에 오지 않게 식을 바꾸기)"
  - ref: dionne-numerical-analysis
    loc: "Exercises, arithmetic.tex:909 — 문제 '둘씩 묶어 더하기'와 같은 발상(더하는 차례에 따라 오차가 달라지는 것을 견주기)"
  - ref: vaes-numerical-analysis
    loc: "Exercises, notes/mainmatter/eigenproblems.typ:1086 — 문제 '최댓값 노름으로 잰 후진 오차'와 같은 종류(잔차를 없애는 가장 작은 섭동을 구하기. 거기서는 고유벡터의 어림과 스펙트럼 노름이다)"
added: 2026-12-23
---

:::exercise[매개변수를 품은 행렬의 LU 분해]
실수 $s$에 대하여
$$
A_s = \begin{pmatrix} 1 & 2 & 1 \\ 2 & s & 4 \\ 1 & 1 & 3 \end{pmatrix}
$$
이라 하자. "LU (n)"은 [[lu-factorization|LU 분해]]의 번호이다.

1. $s \ne 4$일 때 $A_s$의 LU 분해를 구하고, $A_s$가 가역이 아닌 $s$를 모두 구하여라.
2. $A_4$는 가역이지만 LU 분해가 없음을 보여라.
3. $PA_4$가 LU 분해를 갖는 치환행렬 $P$를 하나 찾아, $b = (1, 4, 4)$일 때 $A_4x = b$를 전진 대입과 후진 대입으로 풀어라.
:::

:::solution
**1.** 첫 열의 $2$와 $1$을 첫 행의 배수로 지우고 $t = s - 4$라 하면 남는 $2 \times 2$ 부분은 $\begin{pmatrix} t & 2 \\ -1 & 2 \end{pmatrix}$이다. $t \ne 0$이므로 둘째 행의 $-1/t$배로 $-1$을 지운다.
$$
\begin{aligned}
L &= \begin{pmatrix} 1 & 0 & 0 \\ 2 & 1 & 0 \\ 1 & -1/t & 1 \end{pmatrix}, \\
U &= \begin{pmatrix} 1 & 2 & 1 \\ 0 & t & 2 \\ 0 & 0 & 2 + 2/t \end{pmatrix}
\end{aligned}
$$
곱하면 $LU = A_s$이다. $\det A_s^{[1]} = 1$, $\det A_s^{[2]} = s - 4$가 $0$이 아니므로 LU (4)에 의해 분해는 이것뿐이다. LU (3)에 의해 $\det A_s = t(2 + 2/t) = 2(s - 3)$이다. 행렬식은 $s$의 다항식이고 $s = 4$에서 직접 셈해도 $\det A_4 = 1 \cdot 8 - 2 \cdot 2 + 1 \cdot (-2) = 2$로 같은 식이 맞는다. 따라서 가역이 아닌 $s$는 $3$뿐이다. $A_3$은 가역이 아니지만 LU 분해가 있다.

**2.** $\det A_4 = 2 \ne 0$이므로 $A_4$는 가역이고, $\det A_4^{[2]} = 0$이다. LU (5)에 의해 LU 분해가 없다.

**3.** $P$를 둘째 행과 셋째 행을 맞바꾸는 치환행렬이라 하면
$$
\begin{aligned}
PA_4 &= \begin{pmatrix} 1 & 2 & 1 \\ 1 & 1 & 3 \\ 2 & 4 & 4 \end{pmatrix} \\
&= \begin{pmatrix} 1 & 0 & 0 \\ 1 & 1 & 0 \\ 2 & 0 & 1 \end{pmatrix}
\begin{pmatrix} 1 & 2 & 1 \\ 0 & -1 & 2 \\ 0 & 0 & 2 \end{pmatrix}
\end{aligned}
$$
이다. $P$는 가역이므로 $A_4x = b$는 $PA_4x = Pb = (1, 4, 4)$와 같다. LU (2)의 (i)로 $Ly = Pb$를 풀면 $y_1 = 1$, $y_2 = 4 - 1 = 3$, $y_3 = 4 - 2 = 2$이다. (ii)로 $Ux = y$를 풀면 $x_3 = 1$, $x_2 = -(3 - 2) = -1$, $x_1 = 1 - 1 + 2 = 2$이다. 해는 $(2, -1, 1)$이다.
:::

:::exercise[$(j, k)$ 성분이 $\min\{j, k\}$인 행렬]
$n$이 자연수이고 $A$는 $(j, k)$ 성분이 $j$와 $k$ 가운데 크지 않은 수인 $n \times n$ 행렬이라 하자. $C$는 $k \le j$이면 $c_{j,k} = 1$, 아니면 $0$인 $n \times n$ 행렬이다.

1. $A = CC^T$가 $A$의 촐레스키 분해임을 보이고, 모든 $x \in \mathbb{R}^n$에서 $q_A(x)$를 $n$개의 제곱의 합으로 적어라.
2. $\det A$와 $A^{-1}$을 구하여라.
3. $n \ge 3$일 때 $\operatorname{cond}_{\mathrm{row}}(A) = 2n(n + 1)$임을 보여라. $n = 1$, $n = 2$에서는 얼마인가?
:::

:::solution
"촐레스키 (n)"은 [[cholesky-factorization|촐레스키 분해]]의 번호이다.

**1.** $CC^T$의 $(j, k)$ 성분은 $c_{j,l}c_{k,l} = 1$인 $l$의 개수이다. 그런 $l$은 $l \le j$이고 $l \le k$인 자연수이므로 $\min\{j, k\}$개이다. $C$는 대각성분이 모두 $1$인 아래삼각행렬이므로 촐레스키 (1)에 의해 $A$는 양의 정부호이고 이것이 촐레스키 분해이다. 촐레스키 (5)에 의해
$$
q_A(x) = \sum_{k=1}^{n} (x_k + x_{k+1} + \cdots + x_n)^2
$$
이다.

**2.** 촐레스키 (4)에 의해 $\det A = 1$이다. $B$를 대각성분이 $1$, $(k + 1, k)$ 성분이 $-1$($1 \le k < n$), 나머지가 $0$인 행렬이라 하자. $CB$의 $(j, k)$ 성분은 $B$의 $k$번째 열의 처음 $j$개 성분의 합이므로 $j < k$이면 $0$, $j = k$이면 $1$, $j > k$이면 $1 - 1 = 0$이다. 곧 $B = C^{-1}$이고 $A^{-1} = B^TB$이다. $(k, l)$ 성분은 $B$의 $k$번째 열과 $l$번째 열의 내적이므로
$$
\begin{aligned}
(A^{-1})_{k,k} &= 2 \quad (k < n), \\
(A^{-1})_{n,n} &= 1, \\
(A^{-1})_{k,l} &= -1 \quad (|k - l| = 1)
\end{aligned}
$$
이고 나머지 성분은 $0$이다.

**3.** $A$의 성분은 양수이고 $n$번째 행 $(1, 2, \dots, n)$의 성분이 같은 열에서 가장 크므로 $\lVert A \rVert_{\mathrm{row}} = \dfrac{n(n + 1)}{2}$이다. $n \ge 3$이면 $A^{-1}$의 둘째 행의 절댓값의 합은 $1 + 2 + 1 = 4$이고 다른 행에서도 $4$를 넘지 않으므로 $\lVert A^{-1} \rVert_{\mathrm{row}} = 4$이다. 따라서 [[condition-number|행렬의 조건수]]의 정의에 의해 $\operatorname{cond}_{\mathrm{row}}(A) = 2n(n + 1)$이다.

$n = 1$이면 $A = I_1$이므로 $1$이다. $n = 2$이면 $\lVert A \rVert_{\mathrm{row}} = 3$이고 $A^{-1} = \begin{pmatrix} 2 & -1 \\ -1 & 1 \end{pmatrix}$의 최대 행 합이 $3$이므로 $9$이다. 행렬식은 늘 $1$이지만 조건수는 $n$과 함께 커진다.
:::

:::exercise[행마다 수를 곱해 조건수 줄이기]
최대 행 합과 $\operatorname{cond}_{\mathrm{row}}$는 [[induced-matrix-norm|유도 행렬 노름]]과 [[condition-number|행렬의 조건수]]의 것이다. $D$가 가역인 대각행렬이면 $Ax = b$와 $(DA)x = Db$의 해는 같다.

1. $B = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}$이고 $t > 0$이며 $D_t = \operatorname{diag}(1, t)$라 하자. $\operatorname{cond}_{\mathrm{row}}(D_tB)$를 구하고, 이 수를 가장 작게 하는 $t$를 구하여라.
2. $n \times n$ 행렬 $B$가 가역이고 모든 $j$에서 $\sum_{k=1}^{n} |b_{j,k}| = 1$이라 하자. 가역인 모든 $n \times n$ 대각행렬 $D$에서 $\operatorname{cond}_{\mathrm{row}}(B) \le \operatorname{cond}_{\mathrm{row}}(DB)$임을 보여라.
3. $A$가 가역인 $n \times n$ 행렬이면, 가역인 모든 대각행렬 $F$에서 $\operatorname{cond}_{\mathrm{row}}(DA) \le \operatorname{cond}_{\mathrm{row}}(FA)$인 가역 대각행렬 $D$가 있음을 보여라.
:::

:::solution
**1.** $D_tB = \begin{pmatrix} 1 & 1 \\ t & -t \end{pmatrix}$이므로 $\lVert D_tB \rVert_{\mathrm{row}} = 2\max\{1, t\}$이다. 역행렬은
$$
(D_tB)^{-1} = \frac{1}{2}\begin{pmatrix} 1 & 1/t \\ 1 & -1/t \end{pmatrix}
$$
이고 최대 행 합은 $\dfrac{1}{2}\left(1 + \dfrac{1}{t}\right)$이다. 따라서
$$
\begin{aligned}
&\operatorname{cond}_{\mathrm{row}}(D_tB) \\
&\quad =
\begin{cases}
1 + \dfrac{1}{t} & (0 < t \le 1) \\
1 + t & (t \ge 1)
\end{cases}
\end{aligned}
$$
이다. 가장 작은 값은 $t = 1$에서의 $2$이다. $t = \dfrac{1}{1000}$이면 $1001$이다.

**2.** $D = \operatorname{diag}(d_1, \dots, d_n)$이고 $m$이 $|d_1|, \dots, |d_n|$ 가운데 가장 큰 수라 하자. $DB$의 $j$번째 행의 절댓값의 합은 $|d_j|$이므로 $\lVert DB \rVert_{\mathrm{row}} = m$이다. $B^{-1}$의 성분을 $c_{j,k}$로 쓰면 $(DB)^{-1} = B^{-1}D^{-1}$의 $(j, k)$ 성분은 $c_{j,k}/d_k$이고, 모든 $j$에서
$$
\sum_{k=1}^{n} \frac{|c_{j,k}|}{|d_k|} \ge \frac{1}{m}\sum_{k=1}^{n} |c_{j,k}|
$$
이다. 따라서 $\lVert (DB)^{-1} \rVert_{\mathrm{row}} \ge \dfrac{1}{m}\lVert B^{-1} \rVert_{\mathrm{row}}$이다. $\lVert B \rVert_{\mathrm{row}} = 1$이므로
$$
\begin{aligned}
\operatorname{cond}_{\mathrm{row}}(DB) &\ge m \cdot \frac{1}{m}\lVert B^{-1} \rVert_{\mathrm{row}} \\
&= \operatorname{cond}_{\mathrm{row}}(B)
\end{aligned}
$$
이다.

**3.** $A$는 가역이므로 모든 성분이 $0$인 행이 없다. $s_j = \sum_{k=1}^{n} |a_{j,k}| > 0$으로 두고 $D = \operatorname{diag}(1/s_1, \dots, 1/s_n)$이라 하면 $B = DA$는 2의 가정을 만족한다. $F$가 가역 대각행렬이면 $FD^{-1}$도 그렇고 $FA = (FD^{-1})B$이므로 2에서 결론이 나온다.
:::

:::exercise[성분을 조금씩 바꾼 방정식]
$2 \times 2$ 행렬 $E$와 $g \in \mathbb{R}^2$의 성분의 절댓값이 모두 $\dfrac{1}{100}$ 이하라 하자. 노름은 최댓값 노름 $\lVert \cdot \rVert_{\ell^\infty}$이고, "섭동 (n)"은 [[perturbation-of-linear-systems|연립일차방정식의 섭동]]의 번호이다.

1. $A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$, $b = (4, 3)$이라 하자. $A + E$는 가역이고, $(A + E)y = b + g$의 해 $y$는 $\lVert y - (1, 1) \rVert_{\ell^\infty} \le \dfrac{1}{41}$을 만족함을 보여라.
2. $A' = \begin{pmatrix} 100 & 99 \\ 99 & 98 \end{pmatrix}$에서는 섭동 (1)의 $\theta < 1$이 어떤 $E$에서 성립하지 않는가? 조건에 맞는 $E$ 가운데 $A' + E$가 가역이 아닌 것을 하나 찾아라.
:::

:::solution
**1.** $A^{-1} = \dfrac{1}{5}\begin{pmatrix} 2 & -1 \\ -1 & 3 \end{pmatrix}$이므로 $\lVert A^{-1} \rVert_{\mathrm{row}} = \dfrac{4}{5}$이고 $\lVert E \rVert_{\mathrm{row}} \le \dfrac{1}{50}$이다. 따라서 $\theta \le \dfrac{2}{125} < 1$이고, 섭동 (1)에 의해 $A + E$는 가역이다. $x = (1, 1)$은 $Ax = b$의 해이고 $\lVert x \rVert_{\ell^\infty} = 1$이므로 섭동 (2)에 의해
$$
\begin{aligned}
&\lVert y - x \rVert_{\ell^\infty} \\
&\quad \le \frac{4/5}{1 - 2/125}\left(\frac{1}{100} + \frac{1}{50}\right) \\
&\quad = \frac{100}{123} \cdot \frac{3}{100} = \frac{1}{41}
\end{aligned}
$$
이다. $\dfrac{1}{1 - \theta}$는 $\theta$에 대하여 단조증가이므로 $\theta$를 $\dfrac{2}{125}$로 바꾸어도 된다.

**2.** $\det A' = -1$이고 $A'^{-1} = \begin{pmatrix} -98 & 99 \\ 99 & -100 \end{pmatrix}$이므로 $\lVert A'^{-1} \rVert_{\mathrm{row}} = 199$이다. $\theta < 1$인 것은 정확히 $\lVert E \rVert_{\mathrm{row}} < \dfrac{1}{199}$일 때이다. 예를 들어 모든 성분이 $\dfrac{1}{100}$인 $E$에서는 $\theta = \dfrac{199}{50}$이다.

첫 열의 두 성분만 바꾸어 $e_{1,1} = \dfrac{1}{197}$, $e_{2,1} = -\dfrac{1}{197}$, $e_{1,2} = e_{2,2} = 0$이라 하면
$$
\begin{aligned}
&\det(A' + E) \\
&\quad = 98\left(100 + \frac{1}{197}\right) \\
&\qquad - 99\left(99 - \frac{1}{197}\right) \\
&\quad = -1 + \frac{98 + 99}{197} = 0
\end{aligned}
$$
이다. $\dfrac{1}{197} < \dfrac{1}{100}$이므로 $E$는 조건에 맞는다. 이 $E$의 최대 행 합은 $\dfrac{1}{197}$로, [[condition-number|행렬의 조건수]]의 (3)이 주는 하한 $\dfrac{\lVert A' \rVert_{\mathrm{row}}}{\operatorname{cond}_{\mathrm{row}}(A')} = \dfrac{1}{199}$에 가깝다.
:::

:::exercise[최댓값 노름으로 잰 후진 오차]
$A$가 $n \times n$ 실행렬이고 $b, y \in \mathbb{R}^n$이며 $y \ne 0$, $r = b - Ay$라 하자. [[perturbation-of-linear-systems|연립일차방정식의 섭동]]의 (4)의 (ii)는 $(A + E)y = b$인 $E$ 가운데 스펙트럼 노름이 가장 작은 것 $E_0$을 준다.

1. $(A + E)y = b$인 행렬 $E$ 가운데 $\lVert E \rVert_{\mathrm{row}} = \dfrac{\lVert r \rVert_{\ell^\infty}}{\lVert y \rVert_{\ell^\infty}}$인 것이 있고, 이것이 그런 $E$의 최대 행 합 가운데 가장 작은 수임을 보여라.
2. $A = \begin{pmatrix} 1 & 2 \\ 2 & -1 \end{pmatrix}$, $b = \left(\dfrac{23}{2}, 2\right)$, $y = (3, 4)$일 때 $E_0$과 1의 행렬을 하나 구하고, 두 행렬의 최대 행 합과 스펙트럼 노름을 견주어라.
:::

:::solution
**1.** 섭동 항목의 (4)의 (i)을 최댓값 노름에 쓰면, $(A + E)y = b$인 것은 정확히 $Ey = r$일 때이고 이때 $\dfrac{\lVert r \rVert_{\ell^\infty}}{\lVert y \rVert_{\ell^\infty}} \le \lVert E \rVert_{\mathrm{row}}$이다. 최댓값 노름이 유도하는 행렬 노름이 최대 행 합이라는 것은 [[induced-matrix-norm|유도 행렬 노름]]의 (3)이다.

$|y_m| = \lVert y \rVert_{\ell^\infty}$인 가장 작은 번호 $m$을 잡으면 $y_m \ne 0$이다. $m$번째 열이 $\dfrac{1}{y_m}r$이고 나머지 열이 $0$인 행렬을 $E_1$이라 하면 $E_1y = r$이고, $j$번째 행의 절댓값의 합은 $\dfrac{|r_j|}{|y_m|}$이다. 따라서 $\lVert E_1 \rVert_{\mathrm{row}} = \dfrac{\lVert r \rVert_{\ell^\infty}}{\lVert y \rVert_{\ell^\infty}}$이다. $r = 0$이면 $E_1 = O$이다.

**2.** $Ay = (11, 2)$이므로 $r = \left(\dfrac{1}{2}, 0\right)$이고 $\lVert y \rVert = 5$이다. $E_0$의 $(j, k)$ 성분은 $\dfrac{r_jy_k}{25}$이므로
$$
\begin{aligned}
E_0 &= \begin{pmatrix} 3/50 & 4/50 \\ 0 & 0 \end{pmatrix}, \\
E_1 &= \begin{pmatrix} 0 & 1/8 \\ 0 & 0 \end{pmatrix}
\end{aligned}
$$
이다. 최대 행 합은 $E_0$이 $\dfrac{7}{50}$, $E_1$이 $\dfrac{1}{8}$이고 $\dfrac{1}{8} < \dfrac{7}{50}$이다. 스펙트럼 노름은 $E_0$이 $\dfrac{\lVert r \rVert}{\lVert y \rVert} = \dfrac{1}{10}$이다. $E_1v = \left(\dfrac{v_2}{8}, 0\right)$이므로 $\lVert E_1v \rVert \le \dfrac{1}{8}\lVert v \rVert$이고 $v = e_2$에서 등호가 성립하여 $E_1$의 스펙트럼 노름은 $\dfrac{1}{8}$이다. 가장 작은 섭동은 크기를 무엇으로 재는지에 따라 다르다.
:::

:::exercise[두 제곱의 차를 셈하는 두 차례]
$\mathsf{fl}_+$, $\mathsf{fl}_\times$가 [[rounding-model|반올림 모형]]의 정밀도 $u$인 반올림 산술의 함수이고 $a$, $b$가 실수라 하자.
$$
\begin{aligned}
p &= \mathsf{fl}_+\bigl(\mathsf{fl}_\times(a, a), -\mathsf{fl}_\times(b, b)\bigr), \\
q &= \mathsf{fl}_\times\bigl(\mathsf{fl}_+(a, -b), \mathsf{fl}_+(a, b)\bigr)
\end{aligned}
$$
로 둔다. 둘 다 $a^2 - b^2$을 셈하는 차례이다.

1. 다음 두 부등식을 보여라.
   $$
   \begin{aligned}
   &|p - (a^2 - b^2)| \\
   &\quad \le \bigl((1 + u)^2 - 1\bigr)(a^2 + b^2), \\
   &|q - (a^2 - b^2)| \\
   &\quad \le \bigl((1 + u)^3 - 1\bigr)\,|a^2 - b^2|
   \end{aligned}
   $$
2. 유효숫자 $2$개의 산술로 $a = 65$, $b = 64$일 때 $p$와 $q$를 구하고, $a^2 - b^2$에 대한 상대적인 오차 $\dfrac{|p - (a^2 - b^2)|}{|a^2 - b^2|}$과 $\dfrac{|q - (a^2 - b^2)|}{|a^2 - b^2|}$를 견주어라.
:::

:::solution
**1.** 반올림 모형의 (1)에 의해 절댓값이 $u$ 이하인 $\delta_1, \delta_2, \delta_3$이 있어
$$
\begin{aligned}
p &= a^2(1 + \delta_1)(1 + \delta_3) \\
&\quad - b^2(1 + \delta_2)(1 + \delta_3)
\end{aligned}
$$
이다. 같은 항목의 (2)에 의해 $|(1 + \delta_i)(1 + \delta_3) - 1| \le (1 + u)^2 - 1$이므로 삼각부등식에서 첫 부등식이 나온다.

$q$에서도 절댓값이 $u$ 이하인 $\eta_1, \eta_2, \eta_3$이 있어
$$
\begin{aligned}
q &= (a - b)(1 + \eta_1) \\
&\quad \cdot (a + b)(1 + \eta_2)(1 + \eta_3)
\end{aligned}
$$
이다. 곧 $q$는 $a^2 - b^2$에 세 인자의 곱을 곱한 수이므로 (2)에서 둘째 부등식이 나온다.

**2.** $65^2 = 4225$, $64^2 = 4096$이고 유효숫자 $2$개로 반올림하면 $4200$, $4100$이다. 그 차 $100$은 유효숫자 $2$개로 그대로이므로 $p = 100$이다. $a - b = 1$은 그대로이고 $a + b = 129$는 $130$이 되므로 $q = 130$이다. 정확한 값은 $129$이다. 상대적인 오차는 $p$가 $\dfrac{29}{129}$, $q$가 $\dfrac{1}{129}$이다.

1의 첫 부등식을 $|a^2 - b^2|$으로 나누면 오른쪽에 $\dfrac{a^2 + b^2}{|a^2 - b^2|} = \dfrac{8321}{129}$이 붙고, 이 수는 $64$보다 크다. 둘째 부등식에는 이런 인자가 없다. 가까운 두 수를 먼저 정확히 빼는지, 반올림한 뒤에 빼는지의 차이이다.
:::

:::exercise[둘씩 묶어 더하기]
$\mathsf{fl}_+$가 [[rounding-model|반올림 모형]]의 정밀도 $u$인 반올림 산술의 함수라 하자. $0$ 이상인 정수 $m$과 $2^m$개의 실수 $a_1, \dots, a_{2^m}$에 대하여 **둘씩 묶어 셈한 합** $S(a_1, \dots, a_{2^m})$을 다음과 같이 정한다. $m = 0$이면 $a_1$이고, $m \ge 1$이면 앞의 $2^{m-1}$개와 뒤의 $2^{m-1}$개를 각각 둘씩 묶어 셈한 합을 $S'$, $S''$이라 할 때 $\mathsf{fl}_+(S', S'')$이다.

1. $n = 2^m$이면
   $$
   \begin{aligned}
   &\Bigl|S(a_1, \dots, a_n) - \sum_{k=1}^{n} a_k\Bigr| \\
   &\quad \le \bigl((1 + u)^m - 1\bigr)\sum_{k=1}^{n} |a_k|
   \end{aligned}
   $$
   임을 보여라. 차례로 셈한 합의 어림과 견주어라.
2. 유효숫자 $2$개의 산술에서 $a_1 = 1$, $a_2 = \cdots = a_8 = \dfrac{3}{100}$이라 하자. 차례로 셈한 합과 둘씩 묶어 셈한 합을 구하고 정확한 합과 견주어라.
:::

:::solution
**1.** 절댓값이 $(1 + u)^m - 1$ 이하인 $\eta_1, \dots, \eta_n$이 있어 $S(a_1, \dots, a_n) = \sum_{k=1}^{n} a_k(1 + \eta_k)$임을 $m$에 대한 귀납으로 보인다. $m = 0$이면 $\eta_1 = 0$이다. $m \ge 1$이고 $m - 1$에서 성립한다고 하자. $S'$과 $S''$에 귀납 가정을 쓰고 반올림 모형의 (1)을 쓰면, 절댓값이 $(1 + u)^{m-1} - 1$ 이하인 $\eta_k'$과 $|\delta| \le u$인 하나의 $\delta$가 있어
$$
\begin{aligned}
&S(a_1, \dots, a_n) \\
&\quad = (S' + S'')(1 + \delta) \\
&\quad = \sum_{k=1}^{n} a_k(1 + \eta_k')(1 + \delta)
\end{aligned}
$$
이다. $\eta_k = \eta_k' + \delta + \eta_k'\delta$로 두면
$$
\begin{aligned}
|\eta_k| &\le (1 + |\eta_k'|)(1 + |\delta|) - 1 \\
&\le (1 + u)^m - 1
\end{aligned}
$$
이다. 이제 $S(a_1, \dots, a_n) - \sum a_k = \sum a_k\eta_k$에 삼각부등식을 쓴다.

차례로 셈한 합에서는 같은 항목의 (3)이 지수 $n - 1 = 2^m - 1$을 준다. 둘씩 묶으면 지수가 $m$이다. 두 방법 모두 덧셈은 $n - 1$번이지만, 수 하나가 거치는 반올림의 횟수가 다르다.

**2.** 차례로 더하면 $1 + \dfrac{3}{100} = \dfrac{103}{100}$이 유효숫자 $2$개로 $1$이 되고, 이것이 일곱 번 되풀이되어 합은 $1$이다.

둘씩 묶으면 처음 네 합은 $1$, $\dfrac{6}{100}$, $\dfrac{6}{100}$, $\dfrac{6}{100}$이다. 다음 두 합은 $\dfrac{106}{100}$을 반올림한 $\dfrac{11}{10}$과 $\dfrac{12}{100}$이고, 마지막 합은 $\dfrac{122}{100}$를 반올림한 $\dfrac{12}{10}$이다. 정확한 합은 $\dfrac{121}{100}$이므로 오차는 차례로 셈한 합이 $\dfrac{21}{100}$, 둘씩 묶어 셈한 합이 $\dfrac{1}{100}$이다. 1의 부등식은 오차의 상한만 견주는 것이고, 이 예는 한 경우의 값이다.
:::
