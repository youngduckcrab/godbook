---
written_by: Claude
status: reviewed
sources:
  - ref: etingof-introduction-to-representation-theory
    loc: "7.2절, Proposition 7.3의 유일성 부분, p.106"
added: 2026-12-29
---

:::exercise[블록 위삼각행렬의 대수와 그 근기]
$k$가 체이고
$$
A = \{a \in M_{3 \times 3}(k) : a_{3,1} = a_{3,2} = 0\}
$$
라 하자. $A$는 $M_{3 \times 3}(k)$의 부분대수이다.

1. $\operatorname{Jac}(A)$의 기저를 구하라.
2. $A/\operatorname{Jac}(A) \cong M_{2 \times 2}(k) \times k$임을 보이고, 단순 왼쪽 $A$-가군을 동형을 빼고 모두 구하라.
3. 열의 공간 $k^3$을 행렬과 열의 곱으로 왼쪽 $A$-가군으로 볼 때, 이 가군이 반단순가군이 아님을 보이고 길이를 구하라.
:::

:::solution
**1.** $K = \{\beta E_{1,3} + \gamma E_{2,3} : \beta, \gamma \in k\}$라 하자. $a \in A$를 처음 두 행과 두 열로 된 $2 \times 2$ 행렬 $P(a)$와 $a_{3,3}$의 순서쌍으로 보내는 함수를
$$
\pi : A \to M_{2 \times 2}(k) \times k
$$
라 하자. $a, b \in A$이면 $b_{3,1} = b_{3,2} = 0$이므로 $P(ab) = P(a)P(b)$이고, $a_{3,1} = a_{3,2} = 0$이므로 $(ab)_{3,3} = a_{3,3}b_{3,3}$이다. 따라서 $\pi$는 전사인 $k$-대수 준동형이고 핵은 $K$이다. 특히 $K$는 양쪽 아이디얼이다.

$E_{i,3}E_{j,3} = O$($i, j \in \{1, 2\}$)이므로 $K$의 모든 원소의 제곱은 $O$이다. [[jacobson-radical|제이컵슨 근기]]의 (4)에 의해 $K \subseteq \operatorname{Jac}(A)$이다. [[artin-wedderburn-theorem|아르틴–웨더번 정리]]의 (1)에 의해 $M_{2 \times 2}(k) \times k$는 반단순환이고, [[radical-and-simple-modules|근기와 단순가군, 나카야마 보조정리]]의 (5)의 (iii)에 의해 그 근기는 $\{0\}$이다. [[radical-of-quotients-and-matrix-rings|몫환, 직곱, 행렬환의 근기]]의 (1)의 (i)에 의해 $\pi(\operatorname{Jac}(A)) = \{0\}$이므로 $\operatorname{Jac}(A) \subseteq K$이다. 따라서 $\operatorname{Jac}(A) = K$이고 기저는 $E_{1,3}$, $E_{2,3}$이다.

**2.** 동형은 1의 $\pi$에서 나온다. 차원은 $7 = 2 + 4 + 1$로 맞는다. 근기와 단순가군 항목의 (1)에 의해 단순 왼쪽 $A$-가군에는 $K$가 $0$으로 작용하므로, [[simple-left-module|단순가군]]의 (5)에 의해 단순 왼쪽 $A$-가군은 단순 왼쪽 $A/K$-가군을 $A$-가군으로 본 것이다. 단순가군 항목의 (6)과 [[matrix-rings-over-division-rings|나눗셈환 위의 행렬환]]의 (1)의 (iii)에 의해, 동형을 빼면 다음 둘이다.

- $a$가 $P(a)$를 곱하는 것으로 작용하는 $k^2$
- $a$가 $a_{3,3}$을 곱하는 것으로 작용하는 $k$

**3.** $K$의 원소는 셋째 성분만 읽어 처음 두 성분에 옮기므로
$$
K k^3 = \{x \in k^3 : x_3 = 0\} \ne \{0\}
$$
이다. 근기와 단순가군 항목의 (5)의 (i)에 의해 $k^3$은 반단순가군이 아니다. $N = Kk^3$이라 하면 $N$은 2의 $k^2$과, $k^3/N$은 2의 $k$와 동형이다. 둘은 단순가군이므로 $\{0\}, N, k^3$은 조성열이고 길이는 $2$이다.
:::

:::exercise[열과 행의 곱을 뺀 행렬의 역]
$D$가 나눗셈환이고 $n$이 자연수라 하자. $u_1, \dots, u_n, v_1, \dots, v_n \in D$에 대하여 $W \in M_{n \times n}(D)$를 $(i, j)$ 성분이 $u_iv_j$인 행렬이라 하고
$$
s = \sum_{i=1}^{n} v_iu_i
$$
로 두자.

1. $I_n - W$가 가역원인 것은 정확히 $s \ne 1$일 때임을 보여라. $s \ne 1$이면 역원은 $(i, j)$ 성분이 $u_i(1 - s)^{-1}v_j$인 행렬 $W'$에 대하여 $I_n + W'$임을 보여라.
2. $D = \mathbf{H}$, $n = 2$이고 $u_1 = v_1 = \mathbf{i}$, $u_2 = v_2 = \mathbf{j}$일 때 $I_2 - W$와 그 역원을 구하라.
3. $D = \mathbf{H}$, $n = 2$에서 $\sum_{i=1}^{2} u_iv_i \ne \mathbf{1}$이지만 $I_2 - W$가 가역원이 아닌 예를 들어라.
:::

:::solution
**1.** 첫째 열이 $u_1, \dots, u_n$이고 나머지 성분이 $0$인 행렬을 $a$, 첫째 행이 $v_1, \dots, v_n$이고 나머지 성분이 $0$인 행렬을 $b$라 하자. $ab = W$이고 $ba = sE_{1,1}$이다. [[jacobson-radical|제이컵슨 근기]]의 (3)에 의해 $I_n - W$가 가역원인 것은 정확히 $I_n - sE_{1,1}$이 가역원일 때이다. $I_n - sE_{1,1}$은 대각성분이 차례로 $1 - s, 1, \dots, 1$인 대각행렬이다. $s = 1$이면 첫째 행이 $0$이고, 어떤 행렬을 오른쪽에 곱해도 첫째 행이 $0$이므로 가역원이 아니다. $s \ne 1$이면 대각성분이 $(1 - s)^{-1}, 1, \dots, 1$인 대각행렬 $c$가 역원이다.

$s \ne 1$이라 하자. 같은 (3)에 의해 $I_n + acb$가 $I_n - ab$의 역원이다. $a$는 첫째 열만, $b$는 첫째 행만 $0$이 아닐 수 있으므로 $acb$의 $(i, j)$ 성분은 $u_i(1 - s)^{-1}v_j$이다. 곧 $acb = W'$이다.

**2.** $s = \mathbf{i}^2 + \mathbf{j}^2 = -2 \cdot \mathbf{1}$이고 $1 - s = 3 \cdot \mathbf{1}$이다. $\mathbf{i}\mathbf{j} = \mathbf{k}$, $\mathbf{j}\mathbf{i} = -\mathbf{k}$이므로
$$
\begin{aligned}
W &= \begin{pmatrix} -\mathbf{1} & \mathbf{k} \\ -\mathbf{k} & -\mathbf{1} \end{pmatrix}, \\
I_2 - W &= \begin{pmatrix} 2 \cdot \mathbf{1} & -\mathbf{k} \\ \mathbf{k} & 2 \cdot \mathbf{1} \end{pmatrix}
\end{aligned}
$$
이고, 역원은 $I_2 + \frac{1}{3}W$, 곧
$$
\frac{1}{3}\begin{pmatrix} 2 \cdot \mathbf{1} & \mathbf{k} \\ -\mathbf{k} & 2 \cdot \mathbf{1} \end{pmatrix}
$$
이다.

**3.** $u_1 = \mathbf{i}$, $u_2 = \mathbf{1}$, $v_1 = \mathbf{j}$, $v_2 = \mathbf{1} + \mathbf{k}$로 두면
$$
\begin{aligned}
v_1u_1 + v_2u_2 &= \mathbf{j}\mathbf{i} + \mathbf{1} + \mathbf{k} = \mathbf{1}, \\
u_1v_1 + u_2v_2 &= \mathbf{i}\mathbf{j} + \mathbf{1} + \mathbf{k} \\
&= \mathbf{1} + 2 \cdot \mathbf{k}
\end{aligned}
$$
이다. $s = \mathbf{1}$이므로 1에 의해 $I_2 - W$는 가역원이 아니다. $s$를 정할 때 곱하는 순서를 지켜야 한다.
:::

:::exercise[유한 길이인 가군과 근기의 거듭제곱]
$R$이 단위원 $1 \ne 0$을 갖는 환이고 $J = \operatorname{Jac}(R)$이라 하자. $J^0 = R$로 쓴다.

1. $M$이 유한 길이인 왼쪽 $R$-가군이고 $l = \operatorname{len}_R M$이면 $J^lM = \{0\}$임을 보여라.
2. $k$가 체이고 $n$이 자연수이며 $R = k[X]/X^nk[X]$라 하자. 왼쪽 $R$-가군 $R$의 길이가 $n$이고 $J^{n-1}R \ne \{0\}$임을 보여라.
3. $M$이 유한 길이이고 $J^{l-1}M \ne \{0\}$, $l = \operatorname{len}_R M \ge 1$이면
   $$
   M, JM, J^2M, \dots, J^lM
   $$
   을 거꾸로 늘어놓은 것이 $M$의 조성열임을 보여라.
:::

:::solution
**1.** $M_0, \dots, M_l$이 $M$의 조성열이라 하자. $1 \le i \le l$이면 $M_i/M_{i-1}$은 단순가군이므로 [[radical-and-simple-modules|근기와 단순가군, 나카야마 보조정리]]의 (1)에 의해 $J(M_i/M_{i-1}) = \{0\}$, 곧 $JM_i \subseteq M_{i-1}$이다. $J^{i+1}M = J(J^iM)$이므로 $J^iM \subseteq M_{l-i}$임이 $i$에 대한 귀납법으로 나온다. $i = 0$이면 $M \subseteq M_l$이고, $J^iM \subseteq M_{l-i}$이고 $i < l$이면 $J^{i+1}M \subseteq JM_{l-i} \subseteq M_{l-i-1}$이다. $i = l$이면 $J^lM \subseteq M_0 = \{0\}$이다. $l = 0$이면 $M = \{0\}$이고 이때도 성립한다.

**2.** $I = X^nk[X]$, $t = X + I$라 하자. [[jacobson-radical-examples|근기의 예]]의 (2)에 의해 $J$는 $X$가 $h$를 나누는 $h + I$ 전체, 곧 $tR$이다. $R$은 가환환이므로 $J^{n-1}$은 $t^{n-1}$의 배수 전체이고, $t^{n-1} = X^{n-1} + I \ne 0$이므로 $J^{n-1}R \ne \{0\}$이다. $\dim_k R = n$이므로 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (5)에 의해 $\operatorname{len}_R R \le n$이다. $l = \operatorname{len}_R R$이 $n - 1$ 이하이면 1에 의해 $J^{n-1}R \subseteq J^lR = \{0\}$이 되어 어긋난다. 따라서 $\operatorname{len}_R R = n$이다.

**3.** $0 \le i \le l - 1$이라 하자. $J^{i+1}M = J^iM$이면 양쪽에 $J$를 거듭 곱하여 $J^iM = J^{i+1}M = \cdots = J^lM = \{0\}$이고, $i \le l - 1$이므로 $J^{l-1}M = \{0\}$이 되어 가정에 어긋난다. 따라서
$$
\begin{aligned}
\{0\} &= J^lM \subseteq J^{l-1}M \subseteq \cdots \\
&\subseteq JM \subseteq M
\end{aligned}
$$
에서 이웃한 항은 모두 다르다. 조성열 항목의 (3)의 (i)과 (iii)에 의해 이웃한 항의 몫 $l$개의 길이의 합은 $l$이고, 몫이 $\{0\}$이 아니므로 길이는 저마다 $1$ 이상이다. 따라서 모든 몫의 길이가 $1$이고 모두 단순가군이다.
:::

:::exercise[멱영인 왼쪽 아이디얼의 합과 곱]
$R$이 단위원 $1 \ne 0$을 갖는 환이고 $L$, $L'$이 왼쪽 아이디얼이며, 자연수 $m$, $n$에 대하여 $L^m = \{0\}$, $L'^n = \{0\}$이라 하자. $R$에 극소 조건을 가정하지 않는다.

1. $(L + L')^{m+n-1} = \{0\}$임을 보여라.
2. $a \in L$과 $r \in R$의 곱 $ar$의 유한 합 전체를 $LR$이라 하자. $LR$은 $L$을 포함하는 멱영인 양쪽 아이디얼임을 보여라.
3. $m = n = 2$일 때 1의 지수 $3$을 $2$로 줄일 수 없음을 $M_{3 \times 3}(k)$($k$는 체)의 부분대수에서 예를 들어 보여라.
:::

:::solution
**1.** $L + L'$의 원소 $m + n - 1$개의 곱을 전개하면, 인자가 모두 $L \cup L'$에 속하는 곱 $x_1x_2 \cdots x_{m+n-1}$들의 합이다. 이런 곱에서 $L$의 원소로 고른 인자가 $m$개 이상이거나, 그렇지 않으면 $L'$의 원소로 고른 인자가 $n$개 이상이다.

첫째 경우에 $L$의 원소인 인자 $m$개를 왼쪽부터 $x_{i_1}, \dots, x_{i_m}$이라 하자. $x_1 \cdots x_{i_m}$을 $x_{i_1}$, $x_{i_2}, \dots, x_{i_m}$의 바로 뒤에서 끊어 $m$개의 덩어리로 나누면, 각 덩어리는 $L$의 원소로 끝난다. $L$은 왼쪽 아이디얼이므로 각 덩어리는 $L$의 원소이다. 따라서 $x_1 \cdots x_{i_m} \in L^m = \{0\}$이고 전체 곱도 $0$이다. 둘째 경우도 $L'$과 $n$으로 같은 계산을 하여 $0$이다.

**2.** $R$의 원소를 왼쪽에 곱하면 $L$이 왼쪽 아이디얼이므로 $LR$에 남고, 오른쪽에 곱해도 $LR$에 남는다. $a = a \cdot 1$이므로 $L \subseteq LR$이다. $LR$의 원소 $m$개의 곱은
$$
\begin{aligned}
&a_1r_1a_2r_2 \cdots a_mr_m \\
&\quad = a_1(r_1a_2) \cdots (r_{m-1}a_m)\,r_m
\end{aligned}
$$
($a_i \in L$, $r_i \in R$) 꼴의 합이다. $r_ia_{i+1} \in L$이므로 $r_m$ 앞까지의 곱은 $L^m = \{0\}$에 속하고, 전체는 $0$이다.

**3.** $R$을 $i > j$이면 $(i, j)$ 성분이 $0$인 $3 \times 3$ 행렬 전체의 대수라 하자. $L = \{\beta E_{1,2} : \beta \in k\}$, $L' = \{\beta E_{1,3} + \gamma E_{2,3} : \beta, \gamma \in k\}$로 두면, $x \in R$에 대하여
$$
\begin{aligned}
xE_{1,2} &= x_{1,1}E_{1,2}, \\
xE_{1,3} &= x_{1,1}E_{1,3}, \\
xE_{2,3} &= x_{1,2}E_{1,3} + x_{2,2}E_{2,3}
\end{aligned}
$$
이므로 둘은 왼쪽 아이디얼이다. $L^2 = \{O\}$이고 $L'^2 = \{O\}$이지만 $E_{1,2}E_{2,3} = E_{1,3} \ne O$이므로 $(L + L')^2 \ne \{O\}$이다.
:::

:::exercise[중심의 근기]
1. $R$이 단위원 $1 \ne 0$을 갖는 환이면 $Z(R) \cap \operatorname{Jac}(R) \subseteq \operatorname{Jac}(Z(R))$임을 보여라.
2. $k$가 체이고 $A$가 유한차원 $k$-대수이면 $Z(A) \cap \operatorname{Jac}(A) = \operatorname{Jac}(Z(A))$임을 보여라. $A$가 반단순 대수이면 $Z(A)$도 반단순 대수임을 이끌어 내라.
3. 2의 뒤 문장의 역은 거짓임을 보여라. 곧 $Z(A)$는 반단순 대수이지만 $A$는 반단순 대수가 아닌 $A$를 들어라.
4. 2에서 $Z(A)$를 아무 부분대수로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** $x \in Z(R) \cap \operatorname{Jac}(R)$이고 $z \in Z(R)$이라 하자. $zx \in \operatorname{Jac}(R)$이므로 [[jacobson-radical|제이컵슨 근기]]의 (2)의 (i)에 의해 $1 - zx$는 $R$의 가역원이다. $1 - zx \in Z(R)$이므로 [[center-and-opposite-ring|환의 중심과 중심화, 반대환]]의 (2)에 의해 그 역원도 $Z(R)$에 속한다. 따라서 $1 - zx$는 $Z(R)$에서 왼쪽 역원을 갖고, $z$는 임의이므로 $x \in \operatorname{Jac}(Z(R))$이다.

**2.** 1에 의해 $\operatorname{Jac}(Z(A)) \subseteq \operatorname{Jac}(A)$만 보이면 된다. $x \in \operatorname{Jac}(Z(A))$라 하자. $Z(A)$는 유한차원 가환 $k$-대수이므로 [[radical-of-a-finite-dimensional-algebra|유한차원 대수의 근기]]의 (5)의 (i)에 의해 $x^n = 0$인 자연수 $n$이 있다. $a \in A$이면 $x$는 $a$와 교환되므로 $(ax)^n = a^nx^n = 0$이다. 따라서 왼쪽 아이디얼 $Ax$의 모든 원소가 멱영이고, 제이컵슨 근기의 (4)에 의해 $Ax \subseteq \operatorname{Jac}(A)$이다. 특히 $x \in \operatorname{Jac}(A)$이다.

$A$가 반단순 대수이면 유한차원 대수의 근기 항목의 (3)에 의해 $\operatorname{Jac}(A) = \{0\}$이다. 그러면 $\operatorname{Jac}(Z(A)) = \{0\}$이고, 같은 (3)에 의해 $Z(A)$는 반단순 대수이다.

**3.** 첫 문제의 $A = \{a \in M_{3 \times 3}(k) : a_{3,1} = a_{3,2} = 0\}$을 보자. $\operatorname{Jac}(A) \ne \{0\}$이므로 $A$는 반단순 대수가 아니다. $z \in Z(A)$라 하자. $z$는 $E_{1,1}$, $E_{2,2}$, $E_{3,3}$과 교환되므로 대각행렬이다. $zE_{1,2} = E_{1,2}z$에서 $z_{1,1} = z_{2,2}$이고, $zE_{1,3} = E_{1,3}z$에서 $z_{1,1} = z_{3,3}$이다. 따라서 $Z(A) = \{cI_3 : c \in k\} \cong k$이고 이것은 반단순 대수이다.

**4.** $A = M_{2 \times 2}(k)$이고 $B = \{aI_2 + bE_{1,2} : a, b \in k\}$라 하자. $B$는 가환인 부분대수이고, 멱영인 원소는 $a = 0$인 것이므로, 유한차원 대수의 근기 항목의 (5)의 (i)에 의해 $\operatorname{Jac}(B) = \{bE_{1,2} : b \in k\}$이다. $A$는 반단순 대수이므로 $B \cap \operatorname{Jac}(A) = \{O\} \ne \operatorname{Jac}(B)$이다.
:::

:::exercise[근기로 나눈 몫에서 확인하는 전사]
$R$이 단위원 $1 \ne 0$을 갖는 환이고 $J = \operatorname{Jac}(R)$이며 $f : M \to M'$이 왼쪽 $R$-가군의 준동형이라 하자. $f(JM) \subseteq JM'$이므로 $x + JM$을 $f(x) + JM'$으로 보내는 준동형 $\bar{f} : M/JM \to M'/JM'$이 있다.

1. $M'$이 유한생성이고 $\bar{f}$가 전사이면 $f$도 전사임을 보여라.
2. $M$과 $M'$이 유한 길이이고 길이가 같으며 $\bar{f}$가 전사이면 $f$는 동형사상임을 보여라.
3. $M$과 $M'$이 유한생성이고 $\bar{f}$가 동형사상이지만 $f$가 단사가 아닌 예를 들어라.
4. 1에서 $M'$이 유한생성이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** $y \in M'$이라 하자. $\bar{f}$가 전사이므로 $y + JM' = f(x) + JM'$인 $x \in M$이 있다. 따라서 $f(M) + JM' = M'$이다. $M'$이 유한생성이므로 [[radical-and-simple-modules|근기와 단순가군, 나카야마 보조정리]]의 (4)의 (ii)에 의해 $f(M) = M'$이다.

**2.** 유한 길이인 가군은 [[composition-series-of-a-left-module|왼쪽 가군의 조성열과 조르당–횔더 정리]]의 (4)의 (i)과 (iii)에 의해 유한생성이다. 1에 의해 $f$는 전사이고, 그 항목의 (3)의 (iv)에 의해 길이가 같은 두 가군 사이의 전사 준동형은 동형사상이다.

**3.** $R = \mathbb{Z}_4$라 하자. [[jacobson-radical-examples|근기의 예]]의 (3)에 의해 $J = 2\mathbb{Z}_4$이다. $M = R$, $M' = R/J$이고 $f$가 표준 준동형이라 하자. $JM = J$이고 $JM' = \{0\}$이므로 $\bar{f}$는 $R/J$의 항등사상이고 동형사상이다. $f$의 핵은 $J \ne \{0\}$이므로 $f$는 단사가 아니다.

**4.** 근기의 예 항목의 (4)의 환 $R$, 곧 분모를 홀수로 쓸 수 있는 유리수 전체를 보자. $J = 2R$이다. $M = \{0\}$, $M' = \mathbb{Q}$라 하면 모든 $x \in \mathbb{Q}$에서 $x = 2 \cdot \frac{x}{2}$이므로 $JM' = M'$이고 $M'/JM' = \{0\}$이다. $\bar{f}$는 전사이지만 영 준동형 $f : \{0\} \to \mathbb{Q}$는 전사가 아니다.
:::

:::exercise[근기만큼 다른 두 멱등원]
$R$이 단위원 $1 \ne 0$을 갖는 환이고 $J = \operatorname{Jac}(R)$이며, 멱등원 $e, f \in R$이 $e - f \in J$를 만족한다고 하자.

1. $u = fe + (1 - f)(1 - e)$는 가역원이고 $f = ueu^{-1}$임을 보여라.
2. $ef = fe$이면 $e = f$임을 보여라.
3. $M_{2 \times 2}(\mathbb{Z}_9)$에서 1의 가정을 만족하지만 서로 다른 $e$, $f$와 그때의 $u$를 구하라.
:::

:::solution
**1.** 전개하면
$$
\begin{aligned}
u &= fe + 1 - f - e + fe, \\
1 - u &= f + e - 2fe
\end{aligned}
$$
이다. $R/J$에서 $e$와 $f$의 잉여류는 같고 $f^2 = f$이므로 $fe + J = f + J$이고, $1 - u$의 잉여류는 $f + f - 2f = 0$의 잉여류이다. 곧 $1 - u \in J$이고, [[jacobson-radical|제이컵슨 근기]]의 (2)의 (i)에 의해 $u = 1 - (1 - u)$는 가역원이다.

$f(1 - f) = 0$이고 $(1 - e)e = 0$이므로
$$
fu = fe, \qquad ue = fe
$$
이다. 따라서 $fu = ue$이고 $f = ueu^{-1}$이다.

**2.** $w = e - f$라 하자. $ef = fe$이면 $w^2 = e + f - 2ef$이고
$$
\begin{aligned}
w^3 &= (e + f - 2ef)(e - f) \\
&= e - ef + ef - f - 2ef + 2ef \\
&= w
\end{aligned}
$$
이다. 따라서 $w(1 - w^2) = 0$이다. $w^2 \in J$이므로 $1 - w^2$은 가역원이고 $w = 0$이다.

**3.** [[radical-of-quotients-and-matrix-rings|몫환, 직곱, 행렬환의 근기]]의 (4)와 [[jacobson-radical-examples|근기의 예]]의 (3)에 의해 $J$는 모든 성분이 $3\mathbb{Z}_9$에 속하는 행렬 전체이다.
$$
\begin{aligned}
e &= \begin{pmatrix} [1] & [0] \\ [0] & [0] \end{pmatrix}, \\
f &= \begin{pmatrix} [1] & [3] \\ [0] & [0] \end{pmatrix}
\end{aligned}
$$
으로 두면 $e^2 = e$, $f^2 = f$, $e - f \in J$이고 $e \ne f$이다. $fe = e$이고
$$
\begin{aligned}
&(1 - f)(1 - e) \\
&\quad = \begin{pmatrix} [0] & [-3] \\ [0] & [1] \end{pmatrix}\begin{pmatrix} [0] & [0] \\ [0] & [1] \end{pmatrix} \\
&\quad = \begin{pmatrix} [0] & [-3] \\ [0] & [1] \end{pmatrix}
\end{aligned}
$$
이므로
$$
u = \begin{pmatrix} [1] & [-3] \\ [0] & [1] \end{pmatrix}
$$
이다. $ef = f \ne e = fe$이므로 2에 어긋나지 않는다.
:::

:::exercise[삼차식으로 만든 대수의 대각합 형식]
$p, q \in \mathbb{Q}$이고 $f = X^3 + pX + q \in \mathbb{Q}[X]$, $A = \mathbb{Q}[X]/f\mathbb{Q}[X]$라 하자. $t$를 $X$의 잉여류라 하면 $1, t, t^2$은 $A$의 기저이다.

1. $\delta(1, t, t^2) = -4p^3 - 27q^2$임을 보여라.
2. $A$가 반단순 대수인 것은 정확히 $4p^3 + 27q^2 \ne 0$일 때임을 보여라. $f = X^3 - 3X + 1$과 $f = X^3 - 3X + 2$에서는 어떤가?
3. $f = X^3 - 3X + 2$일 때 $\operatorname{Jac}(A)$를 구하고, $T(x, 1) = T(x, t) = T(x, t^2) = 0$인 $x$ 전체와 같은지 직접 계산하여 확인하라.
:::

:::solution
**1.** $t^3 = -pt - q$이다. $\tau_m = \operatorname{tr} L_{t^m}$으로 쓰자. $L_1$은 항등사상이므로 $\tau_0 = 3$이다. $L_t$는 $1, t, t^2$을 $t, t^2, -pt - q$로 보내므로 대각성분이 모두 $0$이고 $\tau_1 = 0$이다. $L_{t^2}$은 $1, t, t^2$을
$$
t^2, \quad -pt - q, \quad t^4 = -pt^2 - qt
$$
로 보내므로 $\tau_2 = -2p$이다. $L$과 대각합은 선형이므로
$$
\begin{aligned}
\tau_3 &= -p\tau_1 - q\tau_0 = -3q, \\
\tau_4 &= -p\tau_2 - q\tau_1 = 2p^2
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\delta(1, t, t^2) \\
&\quad = \det\begin{pmatrix} 3 & 0 & -2p \\ 0 & -2p & -3q \\ -2p & -3q & 2p^2 \end{pmatrix} \\
&\quad = 3(-4p^3 - 9q^2) + 8p^3 \\
&\quad = -4p^3 - 27q^2
\end{aligned}
$$
이다.

**2.** $\mathbb{Q}$의 표수는 $0$이므로 [[trace-form-criterion|대각합 형식에 의한 반단순 판정]]의 (2)에 의해 $A$가 반단순 대수인 것은 정확히 $\delta(1, t, t^2) \ne 0$일 때이다.

- $p = -3$, $q = 1$이면 $\delta = 108 - 27 = 81 \ne 0$이므로 반단순 대수이다.
- $p = -3$, $q = 2$이면 $\delta = 108 - 108 = 0$이므로 반단순 대수가 아니다.

**3.** $f = (X - 1)^2(X + 2)$이다. [[jacobson-radical-examples|근기의 예]]의 (2)에 의해 $\operatorname{Jac}(A)$는 $(X - 1)(X + 2)$가 $h$를 나누는 $h$의 잉여류 전체이다. 이런 $h$를 $f$로 나눈 나머지도 $(X - 1)(X + 2)$로 나누어떨어지고, 나머지는 영다항식이거나 차수가 $2$ 이하이므로 $(X - 1)(X + 2)$의 스칼라배이다. $(X - 1)(X + 2) = X^2 + X - 2$이므로
$$
\operatorname{Jac}(A) = \{c(t^2 + t - 2) : c \in \mathbb{Q}\}
$$
이다.

$x = \alpha + \beta t + \gamma t^2$이라 하자. $\tau_0, \dots, \tau_4$는 차례로 $3$, $0$, $6$, $-6$, $18$이므로
$$
\begin{aligned}
T(x, 1) &= 3\alpha + 6\gamma, \\
T(x, t) &= 6\beta - 6\gamma, \\
T(x, t^2) &= 6\alpha - 6\beta + 18\gamma
\end{aligned}
$$
이다. 셋이 모두 $0$이면 첫째와 둘째에서 $\alpha = -2\gamma$, $\beta = \gamma$이고, 이때 셋째는 $-12\gamma - 6\gamma + 18\gamma = 0$으로 성립한다. 따라서 이런 $x$는 정확히 $\gamma(t^2 + t - 2)$이고 $\operatorname{Jac}(A)$와 같다.
:::
