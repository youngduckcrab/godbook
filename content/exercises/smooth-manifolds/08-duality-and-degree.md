---
written_by: Claude
status: reviewed
sources:
  - ref: cannas-symplectic-geometry
    loc: "1.2 Symplectic Forms, Examples 5, p. 7"
added: 2027-01-02
---

:::exercise[원점을 뺀 공간의 콤팩트 받침 코호몰로지]
$n \ge 1$이고 $O = \mathbb{R}^n - \{0\}$이라 하자.

1. 모든 $k$에서 $H^k_c(O) \cong H^{k-1}(\mathbb{S}^{n-1})$임을 보이고 차원을 구하라.
2. $\varphi \in C^\infty(\mathbb{R}^n)$이 원점의 어떤 근방에서 $1$이고 받침이 콤팩트하다고 하자. $d\varphi$를 $O$ 위의 형식으로 보면 $[d\varphi]_c \ne 0$이지만, $\mathbb{R}^n$으로 늘린 $j_*[d\varphi]_c$는 $0$임을 보여라.
3. $n \ge 2$이고 $\eta \in \Omega^{n-1}(O)$가 닫힌 형식이면
   $$
   \int_O d\varphi \wedge \eta = -\int_{\mathbb{S}^{n-1}} \eta
   $$
   임을 보여라. $O$에는 $\mathbb{R}^n$의 표준 방향을 준다.
:::

:::solution
**1.** $x$를 $(\lVert x \rVert^{-1}x, \ln\lVert x \rVert)$로 보내는 것은 $O$에서 $\mathbb{S}^{n-1} \times \mathbb{R}$로 가는 미분동형이고 역은 $(z, t)$를 $e^tz$로 보낸다. [[compactly-supported-cohomology|콤팩트 받침 코호몰로지]]의 (1)의 (iii)과 (2), (1)의 (i)에 의해
$$
\begin{aligned}
H^k_c(O) &\cong H^k_c(\mathbb{S}^{n-1} \times \mathbb{R}) \\
&\cong H^{k-1}_c(\mathbb{S}^{n-1}) \\
&= H^{k-1}(\mathbb{S}^{n-1})
\end{aligned}
$$
이다. [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)에 의해, $n \ge 2$이면 $k = 1$과 $k = n$에서 $1$차원이고 나머지는 $\{0\}$이다. $n = 1$이면 $H^1_c(O)$만 $2$차원이고 나머지는 $\{0\}$이다.

**2.** $d\varphi$는 원점의 근방에서 $0$이므로 그 받침은 $O$ 안의 콤팩트 집합이다. $d\varphi = dg$인 $g \in \Omega^0_c(O)$가 있다고 하자. $\varphi - g$는 $O$에서 국소 상수이다. $e_1$을 첫째 단위벡터라 하면 $\varphi - g$는 연결집합 $\{te_1 : t > 0\}$에서 상수이다. $g$의 받침은 $O$의 콤팩트 부분집합이므로 $t$가 충분히 작으면 $g(te_1) = 0$이고 $\varphi(te_1) = 1$이다. $t$가 충분히 크면 $g(te_1) = \varphi(te_1) = 0$이다. 그러면 $1 = 0$이 되어 모순이다. 따라서 $[d\varphi]_c \ne 0$이다.

$\mathbb{R}^n$에서는 $\varphi$ 자신의 받침이 콤팩트하므로 $j_*(d\varphi) = d\varphi$는 $\Omega^0_c(\mathbb{R}^n)$의 원소의 외미분이고 $j_*[d\varphi]_c = 0$이다.

**3.** $\lVert x \rVert \le \varepsilon$에서 $\varphi = 1$인 $\varepsilon > 0$을 잡고 $N = \{x : \lVert x \rVert \ge \varepsilon\}$으로 둔다. $N$은 $\lVert x \rVert^2 - \varepsilon^2 \ge 0$으로 정해지는 경계가 있는 다양체이고 경계는 반지름 $\varepsilon$인 구면 $S_\varepsilon$이다. $N$의 경계에서 바깥쪽 벡터는 원점을 향하므로, 경계의 방향은 공의 경계로서 $S_\varepsilon$에 주는 표준 방향의 반대이다. $d\eta = 0$이므로 $d(\varphi\eta) = d\varphi \wedge \eta$이고, $\varphi\eta$를 $N$으로 제한한 것의 받침은 콤팩트하며, $N$ 밖에서 $d\varphi = 0$이다. [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (1)에 의해
$$
\begin{aligned}
\int_O d\varphi \wedge \eta &= \int_N d(\varphi\eta) \\
&= -\int_{S_\varepsilon} \varphi\eta \\
&= -\int_{S_\varepsilon} \eta
\end{aligned}
$$
이다. 마지막에는 표준 방향을 쓴다. $H(t, z) = ((1 - t)\varepsilon + t)z$는 $[0, 1] \times \mathbb{S}^{n-1}$에서 $O$로 가는 매끄러운 사상이므로 같은 항목의 (7)에 의해 $\int_{S_\varepsilon} \eta = \int_{\mathbb{S}^{n-1}} \eta$이다.
:::

:::exercise[열린 뫼비우스 띠의 콤팩트 받침 코호몰로지]
$P = \mathbb{S}^1 \times \mathbb{R}$이고 $\sigma(z, t) = (-z, -t)$라 하자. 군 $\{1, \sigma\}$로 $P$를 나눈 몫다양체를 $B$, 몫사상을 $q : P \to B$라 하자. $B$는 열린 뫼비우스 띠이다.

1. $B$에 방향을 줄 수 없고 $H^0_c(B) = H^2_c(B) = \{0\}$임을 보여라.
2. $H^1_c(B) = \{0\}$임을 보여라. 곧 $B$ 위의 받침이 콤팩트한 닫힌 $1$-형식은 모두 받침이 콤팩트한 함수의 외미분이다.
3. $H^k(B)$의 차원을 구하고, [[de-rham-poincare-duality|드람 코호몰로지의 푸앵카레 쌍대]]의 (2)에서 방향에 관한 가정을 뺄 수 없음을 확인하라.
:::

:::solution
**1.** $\sigma$는 첫째 성분이 $-z \ne z$이므로 고정점이 없고 $B$는 $2$차원 다양체이다. $P$의 부피형식 $\operatorname{pr}^*\lambda \wedge dt$를 $\sigma$로 당기면 $\lambda$ 쪽은 그대로이고 $dt$는 $-dt$가 되므로 $\sigma$는 방향을 뒤집는다. $P$가 연결이므로 [[smooth-orientation-double-cover|방향을 모은 두 겹 피복]]의 (4)의 (ii)에 의해 $B$에 방향을 줄 수 없다. $B = q(P)$는 연결이므로 [[top-cohomology-and-degree|최고 차수의 코호몰로지와 사상의 차수]]의 (2)에 의해 $H^2_c(B) = \{0\}$이다.

$t^2$은 $\sigma$로 바뀌지 않으므로 $B$ 위의 연속함수를 주고 그 함수는 유계가 아니다. 그래서 $B$는 콤팩트가 아니고, [[compactly-supported-cohomology|콤팩트 받침 코호몰로지]]의 (1)의 (ii)에 의해 $H^0_c(B) = \{0\}$이다.

**2.** $\omega \in \Omega^1_c(B)$가 닫힌 형식이라 하자. $K \subseteq B$가 콤팩트하면 $t^2$은 $K$에서 유계이므로 $q^{-1}(K)$는 어떤 $\mathbb{S}^1 \times [-R, R]$의 닫힌 부분집합이고 콤팩트하다. 곧 $q$는 고유 사상이고 $q^*\omega \in \Omega^1_c(P)$이다.

$e \in C^\infty(\mathbb{R})$를 받침이 콤팩트하고 적분이 $1$인 짝함수로 잡는다. 이런 함수는 적분이 $1$인 것 $e_0$에서 $\frac12(e_0(t) + e_0(-t))$로 얻는다. 콤팩트 받침 코호몰로지의 (2)에 의해 $H^1_c(P) \cong H^0(\mathbb{S}^1)$이고 상수함수 $1$에 대응하는 류의 대표는 $e(t)\,dt$이다. 그래서 실수 $c$와 $g \in \Omega^0_c(P)$가 있어
$$
q^*\omega = c\,e(t)\,dt + dg
$$
이다. $q \circ \sigma = q$이므로 $\sigma^*(q^*\omega) = q^*\omega$이고, $e$가 짝함수이므로 $\sigma^*(e(t)\,dt) = -e(t)\,dt$이다. 따라서
$$
\begin{aligned}
q^*\omega &= \tfrac12\bigl(q^*\omega + \sigma^*(q^*\omega)\bigr) \\
&= d\Bigl(\tfrac12(g + g \circ \sigma)\Bigr)
\end{aligned}
$$
이다. $\frac12(g + g \circ \sigma)$는 $\sigma$로 바뀌지 않으므로 [[cohomology-of-a-finite-quotient|유한군으로 나눈 몫의 드람 코호몰로지]]의 (1)에 의해 $h \circ q$의 꼴이고($h \in C^\infty(B)$), $h$의 받침은 콤팩트 집합 $q(\operatorname{supp} g)$에 든다. $q^*(\omega - dh) = 0$이고 $q^*$는 단사이므로 $\omega = dh$이다.

**3.** 유한군으로 나눈 몫 항목의 (2)에 의해 $H^k(B) \cong H^k(P)^{\{1, \sigma\}}$이다. $H^k(P)$는 $k = 0$에서 $[1]$이, $k = 1$에서 $[\operatorname{pr}^*\lambda]$가 생성하고 나머지는 $\{0\}$이다. 둘 다 $\sigma$로 바뀌지 않으므로 $\dim H^0(B) = \dim H^1(B) = 1$이고 $H^2(B) = \{0\}$이다.

방향에 관한 가정이 필요 없다면 $\dim H^0(B) = \dim H^2_c(B)$여야 하지만 왼쪽은 $1$, 오른쪽은 $0$이다. $B$에 유한한 볼록한 좋은 덮개가 있다는 가정은 성립한다. $\mathbb{S}^1$을 길이가 같은 열린 호 여섯 개로, 각 호가 이웃한 둘과만 만나고 $-1$배가 호를 호로 보내게 덮는다. 마주 보는 두 호는 만나지 않으므로 (호)$\times \mathbb{R}$의 $q$에 의한 상 세 개는 저마다 $\mathbb{R}^2$과 미분동형이다. 둘의 교집합도 그러하고, 셋의 교집합은 공집합이다.
:::

:::exercise[정수행렬이 주는 원환면의 사상]
$n \ge 1$, $q : \mathbb{R}^n \to T = \mathbb{Z}^n \backslash \mathbb{R}^n$이 몫사상이고 $\theta_1, \dots, \theta_n$은 [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 (4)의 것이며 $T$에 $\theta_1 \wedge \dots \wedge \theta_n$이 정하는 방향을 준다. 성분이 정수인 $n \times n$ 행렬 $A = [a_{ij}]$에 대하여 $f_A(q(x)) = q(Ax)$로 둔다.

1. $f_A : T \to T$가 잘 정해진 매끄러운 사상이고 $\deg f_A = \det A$임을 보여라.
2. $\det A \ne 0$이면 $f_A$의 모든 섬유의 원소는 정확히 $|\det A|$개임을 보여라.
3. $\det A \ne 0$이면 부분군 $A\mathbb{Z}^n$의 $\mathbb{Z}^n$에서의 지표가 $|\det A|$임을 2에서 이끌어 내라.
4. $A = \begin{bmatrix} 2 & 1 \\ 1 & 3 \end{bmatrix}$일 때 $f_A^{-1}(\{q(0)\})$의 원소를 모두 구하라.
:::

:::solution
**1.** $k \in \mathbb{Z}^n$이면 $A(x + k) = Ax + Ak$이고 $Ak \in \mathbb{Z}^n$이므로 잘 정해진다. $f_A \circ q$가 매끄러우므로 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (2)에 의해 $f_A$는 매끄럽다.
$$
\begin{aligned}
q^*(f_A^*\theta_i) &= d\Bigl(\sum_j a_{ij}x_j\Bigr) \\
&= q^*\Bigl(\sum_j a_{ij}\theta_j\Bigr)
\end{aligned}
$$
이고 $q^*$는 단사이므로 $f_A^*\theta_i = \sum_j a_{ij}\theta_j$이다. 따라서
$$
\begin{aligned}
&f_A^*(\theta_1 \wedge \dots \wedge \theta_n) \\
&\ = \det A \cdot \theta_1 \wedge \dots \wedge \theta_n
\end{aligned}
$$
이다. $\theta_1 \wedge \dots \wedge \theta_n$의 적분은 $1$이므로 [[top-cohomology-and-degree|최고 차수의 코호몰로지와 사상의 차수]]의 (4)의 (i)에서 $\deg f_A = \det A$이다.

**2.** 1의 식에서 $f_A^*(\theta_1 \wedge \dots \wedge \theta_n)$은 어느 점에서도 $0$이 아니므로 $d_pf_A$는 모든 $p$에서 동형사상이고, 그 부호는 모두 $\det A$의 부호 $\varepsilon$이다. 그래서 모든 $y \in T$가 정칙값이고, 차수 항목의 (4)의 (ii)에 의해
$$
\det A = \deg f_A = \varepsilon \cdot \lvert f_A^{-1}(\{y\}) \rvert
$$
이다. 양변에 $\varepsilon$을 곱하면 섬유의 원소는 $|\det A|$개이다.

**3.** $f_A(q(x)) = q(0)$인 것은 정확히 $Ax \in \mathbb{Z}^n$일 때이므로, 이 섬유는 $q(A^{-1}k)$, $k \in \mathbb{Z}^n$ 전체이다. $q(A^{-1}k) = q(A^{-1}k')$인 것은 정확히 $A^{-1}(k - k') \in \mathbb{Z}^n$, 곧 $k - k' \in A\mathbb{Z}^n$일 때이다. 그래서 $k + A\mathbb{Z}^n$을 $q(A^{-1}k)$로 보내는 함수는 $\mathbb{Z}^n/A\mathbb{Z}^n$에서 이 섬유로 가는 전단사이고, 2에 의해 지표는 $|\det A|$이다.

**4.** $\det A = 5$이므로 다섯 개를 찾으면 된다. $A(3, -1) = (5, 0)$이므로 $j = 0, 1, 2, 3, 4$에서 $x_j = \frac{j}{5}(3, -1)$은 $Ax_j = (j, 0) \in \mathbb{Z}^2$을 만족한다. 둘째 좌표 $-\frac{j}{5}$의 차가 정수가 아니므로 $q(x_j)$들은 서로 다르다. 따라서 섬유는
$$
\begin{aligned}
&q(0, 0),\ q\bigl(\tfrac35, -\tfrac15\bigr),\ q\bigl(\tfrac65, -\tfrac25\bigr), \\
&q\bigl(\tfrac95, -\tfrac35\bigr),\ q\bigl(\tfrac{12}5, -\tfrac45\bigr)
\end{aligned}
$$
이다.
:::

:::exercise[유한군이 고정점 없이 작용할 때]
$M$이 콤팩트한 다양체이고 유한군 $\Gamma$가 $M$에 미분동형으로 작용하며, 항등원이 아닌 모든 원소는 고정점이 없다고 하자.

1. $|\Gamma|$는 $\chi(M)$의 약수임을 보여라.
2. $k \ge 1$이고 $M = \mathbb{S}^{2k}$이면 $|\Gamma| \le 2$임을 보여라. 또 $|\Gamma| = 2$이면 항등원이 아닌 원소 $\gamma$가 주는 미분동형의 차수는 $-1$임을 보여라.
3. $k \ge 1$이면 홀수 차원 구면 $\mathbb{S}^{2k-1}$에는 모든 자연수 $r$에 대하여 원소가 $r$개인 군이 위와 같이 작용함을 보여라.
4. $M$이 $\mathbb{S}^2$ $k$개의 곱($k \ge 1$)이면 $|\Gamma|$는 $2$의 거듭제곱임을 보여라.
:::

:::solution
**1.** [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (4)와 (1)에 의해 $q : M \to \Gamma \backslash M$은 국소 미분동형인 피복 사상이고, 섬유는 궤도이므로 원소가 $|\Gamma|$개이다. $\Gamma \backslash M$은 콤팩트하므로 유한한 볼록한 좋은 덮개를 갖는다. [[de-rham-euler-characteristic|드람 코호몰로지로 정의한 오일러 표수]]의 (3)에 의해
$$
\chi(M) = |\Gamma| \cdot \chi(\Gamma \backslash M)
$$
이고 $\chi(\Gamma \backslash M)$은 정수이다.

**2.** $\chi(\mathbb{S}^{2k}) = 2$이므로 $|\Gamma|$는 $2$의 약수이다. $|\Gamma| = 2$이면 1에 의해 $\chi(\Gamma \backslash \mathbb{S}^{2k}) = 1$이다. [[cohomology-of-a-finite-quotient|유한군으로 나눈 몫의 드람 코호몰로지]]의 (2)에 의해 $H^i(\Gamma \backslash \mathbb{S}^{2k})$은 $H^i(\mathbb{S}^{2k})$의 불변인 부분과 동형이다. $i = 0$에서 $1$차원이고 $0 < i < 2k$에서 $\{0\}$이므로, 오일러 표수가 $1$이라는 것에서 $H^{2k}$의 불변인 부분은 $\{0\}$이다. $H^{2k}(\mathbb{S}^{2k})$은 $1$차원이므로 $\gamma$는 그 위에 실수 $d$배로 작용하고 $d \ne 1$이다. $\gamma \circ \gamma$가 항등사상이므로 $d^2 = 1$이고 $d = -1$이다. [[top-cohomology-and-degree|최고 차수의 코호몰로지와 사상의 차수]]의 (4)의 (i)에 의해 $d$가 $\gamma$의 차수이다.

**3.** $\mathbb{S}^{2k-1}$을 $\mathbb{C}^k$의 단위구면으로 본다. $\zeta = e^{2\pi i/r}$이라 하고 $\{1, \zeta, \dots, \zeta^{r-1}\}$이 곱셈으로 작용하게 한다. $\zeta^j \ne 1$이면 $(\zeta^j - 1)z = 0$인 $z$는 $0$뿐이므로 구면 위에 고정점이 없다.

**4.** 오일러 표수 항목의 (2)와 (5)에 의해 $\chi(M) = 2^k$이고, 1에 의해 $|\Gamma|$는 $2^k$의 약수이다.
:::

:::exercise[모스 함수의 임계점의 홀짝]
$M$이 콤팩트한 $m$차원 다양체이고 $f$가 $M$ 위의 모스 함수라 하자. $f$의 임계점의 개수를 $c$로 쓴다.

1. $c - \chi(M)$은 짝수임을 보여라. 특히 $m$이 홀수이면 $c$는 짝수이다.
2. $\mathbb{S}^2 \times \mathbb{S}^1$ 위의 모스 함수의 임계점은 넷 이상이고, $F(x, z) = x_3 + z_1$은 임계점이 꼭 넷인 모스 함수임을 보여라.
3. $\mathbb{R}\mathrm{P}^2$ 위의 모스 함수의 임계점은 홀수 개이고 셋 이상이며, 셋인 것이 있음을 보여라.
:::

:::solution
모스 지수가 $k$인 임계점의 개수를 $c_k$라 하자.

**1.** [[morse-inequalities-and-euler-characteristic|모스 부등식과 드람 오일러 표수]]의 (4)에 의해
$$
c - \chi(M) = \sum_{k=0}^{m} \bigl(1 - (-1)^k\bigr)c_k
$$
이고 오른쪽의 계수는 $0$이거나 $2$이다. $m$이 홀수이면 [[de-rham-euler-characteristic|드람 코호몰로지로 정의한 오일러 표수]]의 (4)에 의해 $\chi(M) = 0$이다.

**2.** [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (3)에 의해 $\mathbb{S}^2 \times \mathbb{S}^1$의 $b_0, b_1, b_2, b_3$은 모두 $1$이므로, 모스 부등식 항목의 (3)에 의해 임계점은 넷 이상이다.

$\mathbb{S}^2 \times \mathbb{S}^1$은 $(x, z)$를 이어 쓴 점으로 보내어 $\mathbb{R}^5$ 안의 다양체로 본다. [[morse-function-examples|모스 함수의 예]]의 (1)에 의해 $\mathbb{S}^2$의 함수 $x_3$은 모스 지수가 $0$, $2$인 임계점을 하나씩, $\mathbb{S}^1$의 함수 $z_1$은 모스 지수가 $0$, $1$인 임계점을 하나씩 갖는다. 같은 항목의 (4)에 의해 $F$는 모스 함수이고 임계점은 넷이며 모스 지수는 $0, 1, 2, 3$이다.

**3.** $\chi(\mathbb{R}\mathrm{P}^2) = 1$이므로 1에 의해 $c$는 홀수이다. 모스 부등식 항목의 (1)의 (i)에 의해 $\mathbb{R}^N$ 안의 콤팩트 다양체 위의 모스 함수로 옮겨 볼 수 있고, $\mathbb{R}\mathrm{P}^2$은 공집합이 아니므로 [[morse-functions-and-index-sum|모스 함수의 임계점과 지표의 합]]의 (3)의 (ii)에 의해 $c_0 \ge 1$이고 $c_2 \ge 1$이다. 그래서 $c \ge 2$이고, 홀수이므로 $c \ge 3$이다.

셋인 것을 만든다. $g(x) = x_1^2 + 2x_2^2 + 3x_3^2$은 모스 함수의 예의 (2)에 의해 $\mathbb{S}^2$ 위의 모스 함수이고 임계점은 $e_i$와 $-e_i$ ($i = 1, 2, 3$)의 여섯이다. $g(-x) = g(x)$이므로 $f \circ q = g$인 $f \in C^\infty(\mathbb{R}\mathrm{P}^2)$이 있다($q : \mathbb{S}^2 \to \mathbb{R}\mathrm{P}^2$은 몫사상). $q$는 국소 미분동형이므로, $q$의 국소 역과 $\mathbb{S}^2$의 차트를 이은 차트로 보면 $q(x)$가 $f$의 (비퇴화) 임계점인 것은 정확히 $x$가 $g$의 (비퇴화) 임계점일 때이다. 따라서 $f$는 모스 함수이고 임계점은 $q(e_1)$, $q(e_2)$, $q(e_3)$의 셋이다.
:::

:::exercise[두 구면의 곱의 자기 사상]
$n \ge 1$이고 $\mathbb{S}^n$에 표준 방향을 주며 $\sigma \in \Omega^n(\mathbb{S}^n)$은 $\int_{\mathbb{S}^n} \sigma = 1$인 형식이라 하자. $M = \mathbb{S}^n \times \mathbb{S}^n$에 곱의 방향을 주고 두 사영을 $\pi_1$, $\pi_2$라 하며 $a = \pi_1^*[\sigma]$, $b = \pi_2^*[\sigma]$로 쓴다. $f : M \to M$이 매끄럽고 $f^*a = pa + qb$, $f^*b = ra + sb$라 하자.

1. 이런 실수 $p, q, r, s$가 꼭 하나씩 있고 모두 정수임을 보여라.
2. $n$이 짝수이면 $pq = rs = 0$이고 $\deg f = ps + qr$임을 보여라.
3. $n$이 짝수이고 $\deg f \ne 0$이면 $q = r = 0$이거나 $p = s = 0$임을 보여라.
4. $n = 1$이면 3이 성립하지 않음을 보여라.
:::

:::solution
**1.** [[de-rham-kunneth-formula|드람 코호몰로지의 퀴네트 공식]]의 (2)에 의해 $a$, $b$는 $H^n(M)$의 기저이므로($a = [\sigma] \times [1]$, $b = [1] \times [\sigma]$이다) 실수 $p, q, r, s$가 꼭 하나씩 있다. $y \in \mathbb{S}^n$을 고정하고 $i(x) = (x, y)$라 하면 $\pi_1 \circ i$는 항등사상이고 $\pi_2 \circ i$는 상수이므로 $i^*a = [\sigma]$, $i^*b = 0$이다. 따라서
$$
\begin{aligned}
p\,[\sigma] &= i^*(f^*a) \\
&= (\pi_1 \circ f \circ i)^*[\sigma]
\end{aligned}
$$
이고, 양변을 적분하면 [[top-cohomology-and-degree|최고 차수의 코호몰로지와 사상의 차수]]의 (4)에 의해 $p = \deg(\pi_1 \circ f \circ i)$는 정수이다. $i$를 $x$를 $(y, x)$로 보내는 사상으로 바꾸면 $q$가, $\pi_1$을 $\pi_2$로 바꾸면 $r$와 $s$가 정수임을 같은 방법으로 얻는다.

**2.** $\sigma \wedge \sigma = 0$이므로 $a \wedge a = b \wedge b = 0$이고, $n$이 짝수이므로 $b \wedge a = a \wedge b$이다. [[integral-of-a-form-on-a-manifold|다양체 위의 적분]]의 (5)에 의해 $\int_M a \wedge b = 1$이므로 $a \wedge b \ne 0$이다.
$$
\begin{aligned}
0 &= f^*(a \wedge a) \\
&= (pa + qb) \wedge (pa + qb) \\
&= 2pq\,a \wedge b
\end{aligned}
$$
이므로 $pq = 0$이고, $b$로 같은 계산을 하면 $rs = 0$이다. 또
$$
\begin{aligned}
f^*(a \wedge b) &= (pa + qb) \wedge (ra + sb) \\
&= (ps + qr)\,a \wedge b
\end{aligned}
$$
이고 이것을 적분한 것이 $\deg f$이다.

**3.** $p \ne 0$이면 $pq = 0$에서 $q = 0$이고, $\deg f = ps \ne 0$에서 $s \ne 0$이며, $rs = 0$에서 $r = 0$이다. $p = 0$이면 $\deg f = qr \ne 0$에서 $r \ne 0$이고, $rs = 0$에서 $s = 0$이다.

**4.** $\mathbb{S}^1$의 점을 절댓값이 $1$인 복소수로 보고 $f(u, v) = (uv, v)$라 하자. $f$는 $(u, v)$를 $(u\bar v, v)$로 보내는 사상을 역으로 갖는 미분동형이므로 차수는 $0$이 아니다. 1의 방법으로 읽으면 $\pi_1 \circ f$를 $(u, 1)$과 $(1, v)$로 제한한 것이 모두 항등사상이므로 $p = q = 1$이고, $\pi_2 \circ f = \pi_2$이므로 $r = 0$, $s = 1$이다. $q \ne 0$이고 $p \ne 0$이다. $n$이 홀수이면 $a \wedge b = -b \wedge a$여서 $f^*(a \wedge a) = 0$이 $p$, $q$에 아무 조건도 주지 않는다.
:::

:::exercise[부피는 같지만 옮길 수 없는 심플렉틱 형식]
$\sigma$가 $\mathbb{S}^2$의 부피형식이고 표준 방향에 대하여 $\int_{\mathbb{S}^2} \sigma = 1$이며, $R(x) = (x_1, x_2, -x_3)$에 대하여 $R^*\sigma = -\sigma$라 하자. 예를 들어 [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 $\omega_2$의 $\frac{1}{4\pi}$배가 그러하다. $M = \mathbb{S}^2 \times \mathbb{S}^2$이고 $\pi_1$, $\pi_2$가 두 사영일 때, $0$이 아닌 실수 $\alpha$, $\beta$에 대하여
$$
\omega_{\alpha,\beta} = \alpha\,\pi_1^*\sigma + \beta\,\pi_2^*\sigma
$$
로 둔다.

1. $\omega_{\alpha,\beta}$는 $M$ 위의 심플렉틱 형식임을 보여라.
2. $\alpha, \beta, \alpha', \beta'$이 $0$이 아닌 실수일 때, $\varphi^*\omega_{\alpha,\beta} = \omega_{\alpha',\beta'}$인 미분동형 $\varphi : M \to M$이 있는 것은 정확히 두 집합 $\{|\alpha|, |\beta|\}$와 $\{|\alpha'|, |\beta'|\}$이 같을 때임을 보여라.
3. $\omega_{1,4}$와 $\omega_{2,2}$에 대하여, $\omega_{1,4} \wedge \omega_{1,4} = \omega_{2,2} \wedge \omega_{2,2}$이지만 $\varphi^*\omega_{1,4} = \omega_{2,2}$인 미분동형은 없음을 보여라. 이것은 [[moser-theorem|모저의 정리]]의 (2)와 (3)의 차이에 대해 무엇을 말하는가?
:::

:::solution
**1.** $d\sigma = 0$이므로 $\omega_{\alpha,\beta}$는 닫힌 형식이다. $v = (v_1, v_2) \in T_pM$이 모든 $w$에서 $\omega_{\alpha,\beta}(v, w) = 0$을 만족한다고 하자. $w = (w_1, 0)$을 넣으면 모든 $w_1$에서 $\alpha\,\sigma(v_1, w_1) = 0$이다. $\sigma$는 $2$차원 공간 위의 $0$이 아닌 교대형식이므로 $v_1 = 0$이다. $w = (0, w_2)$를 넣으면 $v_2 = 0$이다.

**2.** *필요조건.* $a = \pi_1^*[\sigma]$, $b = \pi_2^*[\sigma]$로 쓰고, $\varphi^*a = pa + qb$, $\varphi^*b = ra + sb$라 하자. $\varphi$는 미분동형이므로 차수가 $1$이거나 $-1$이다. 문제 '두 구면의 곱의 자기 사상'의 1과 3에 의해 $p, q, r, s$는 정수이고 다음 둘 가운데 하나이다.

- $q = r = 0$이고 $ps = \pm 1$이다. 그러면 $|p| = |s| = 1$이고
  $$
  \varphi^*[\omega_{\alpha,\beta}] = \alpha p\,a + \beta s\,b
  $$
  이다. $[\omega_{\alpha',\beta'}] = \alpha'a + \beta'b$와 비교하면 $|\alpha'| = |\alpha|$, $|\beta'| = |\beta|$이다.
- $p = s = 0$이고 $qr = \pm 1$이다. 그러면 $|q| = |r| = 1$이고
  $$
  \varphi^*[\omega_{\alpha,\beta}] = \beta r\,a + \alpha q\,b
  $$
  이므로 $|\alpha'| = |\beta|$, $|\beta'| = |\alpha|$이다.

어느 쪽이든 두 집합은 같다.

*충분조건.* 두 집합이 같으면 $(|\alpha'|, |\beta'|)$는 $(|\alpha|, |\beta|)$이거나 $(|\beta|, |\alpha|)$이다. 두 인자를 바꾸는 미분동형은 $\omega_{\alpha,\beta}$를 $\omega_{\beta,\alpha}$로 당기므로 앞의 경우라고 해도 된다. 첫째 인자에만 $R$를 쓰는 미분동형은 $\omega_{\alpha,\beta}$를 $\omega_{-\alpha,\beta}$로, 둘째 인자에만 쓰는 것은 $\omega_{\alpha,-\beta}$로 당긴다. 이들을 합성하면 부호를 모두 맞출 수 있다.

**3.** $\sigma \wedge \sigma = 0$이고 $2$-형식은 서로 바꾸어 곱할 수 있으므로
$$
\begin{aligned}
&\omega_{\alpha,\beta} \wedge \omega_{\alpha,\beta} \\
&\ = 2\alpha\beta\,\pi_1^*\sigma \wedge \pi_2^*\sigma
\end{aligned}
$$
이다. $1 \cdot 4 = 2 \cdot 2$이므로 두 부피형식은 같다. 그러나 $\{1, 4\} \ne \{2\}$이므로 2에 의해 $\varphi^*\omega_{1,4} = \omega_{2,2}$인 미분동형은 없다.

부피형식은 모저의 정리의 (2)에 의해 연결인 콤팩트 다양체에서 전체 부피 하나로 분류된다. 심플렉틱 형식은 그렇지 않다. $(1 - t)\omega_{1,4} + t\omega_{2,2} = \omega_{1+t,\,4-2t}$는 $0 \le t \le 1$에서 모두 비퇴화이므로, (3)의 가정 가운데 여기서 어긋나는 것은 $[\omega_0] = [\omega_1]$ 하나이다. 그러므로 이 가정을 $\omega \wedge \omega$의 적분이 같다는 것으로 약하게 바꿀 수 없다.
:::
