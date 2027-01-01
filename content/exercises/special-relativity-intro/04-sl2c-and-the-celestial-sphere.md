---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[빛꼴 벡터에서 복소수 두 개로]
$k = (3, 2, 2, 1)$이라 하자.

1. $\ell(v) = k$이고 $v_2$가 양의 실수인 $v \in \mathbb{C}^2$를 구하여라. $\ell(v) = k$인 $v$는 모두 어떤 것인가?
2. $k$의 빛의 방향이 $\operatorname{Dir}(\jmath(z))$인 복소수 $z$를 구하여라.
3. $N = \begin{pmatrix} 1 & -z \\ 0 & 1 \end{pmatrix}$일 때 $\Phi(N)k$를 구하여라.
:::

:::solution
**1.** $q(k) = -9 + 4 + 4 + 1 = 0$이고 시간 성분이 양수이므로 $k$는 미래 빛꼴이다. [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]]의 (4)와 (1)에 의해 $\ell(v) = k$라는 것은
$$
vv^* = H(k) = \begin{pmatrix} 5 & 1 - 2i \\ 1 + 2i & 1 \end{pmatrix}
$$
이라는 것이다. $|v_2|^2 = 1$이므로 $v_2 = 1$이고, $v_1\overline{v_2} = 1 - 2i$이므로 $v_1 = 1 - 2i$이다. $|v_1|^2 = 5$도 맞는다. 곧 $v = (1 - 2i, 1)$이다. 같은 (4)에 의해 $\ell(v) = k$인 벡터는 정확히 $c(1 - 2i, 1)$, $|c| = 1$이다.

**2.** $[v] = [1 - 2i : 1] = \jmath(1 - 2i)$이므로 $z = 1 - 2i$이다. [[celestial-sphere|천구와 뫼비우스 변환]]의 (4)로 확인하면 $|z|^2 = 5$이고
$$
\operatorname{Dir}(\jmath(z)) = \tfrac16(4, 4, 2)
$$
이다. 이것은 $\frac13(2, 2, 1)$과 같다.

**3.** [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 (6)에 의해 $\Phi(N)k = \ell(Nv)$이다. $Nv = (v_1 - zv_2, v_2) = (0, 1)$이므로
$$
\Phi(N)k = \ell\bigl((0, 1)\bigr) = \tfrac12(1, -1, 0, 0)
$$
이다. 시간 성분이 $3$에서 $\frac12$로 줄었다. 천구와 뫼비우스 변환의 (3)이 말하는 배율 $\lVert Nv \rVert^2/\lVert v \rVert^2 = \frac16$과 맞는다.
:::

:::exercise[행렬식으로 읽는 두 빛 사이의 각]
$v, w \in \mathbb{C}^2$가 영벡터가 아니고, 첫째 열이 $v$, 둘째 열이 $w$인 행렬을 $A$라 하자. $\det A = v_1w_2 - v_2w_1$이다.

1. $AA^* = H(\ell(v) + \ell(w))$임을 보이고
   $$
   \eta(\ell(v), \ell(w)) = -\tfrac12|\det A|^2
   $$
   을 이끌어 내어라.
2. $\ell(v)$와 $\ell(w)$의 빛의 방향을 $y$, $y'$이라 하면
   $$
   \frac{1 - \langle y, y' \rangle}{2} = \frac{|\det A|^2}{\lVert v \rVert^2\lVert w \rVert^2}
   $$
   임을 보여라.
3. $y' = -y$인 것은 정확히 $\mathbb{C}^2$의 표준내적에서 $\langle v, w \rangle = 0$일 때임을 보여라.
:::

:::solution
**1.** $AA^*$의 $(j, k)$ 성분은 $v_j\overline{v_k} + w_j\overline{w_k}$이므로 $AA^* = vv^* + ww^*$이다. [[hermitian-matrices-and-minkowski-space|에르미트 행렬로 쓴 민코프스키 공간]]의 (4)와 (1)에 의해 이것은 $H(\ell(v) + \ell(w))$이다. 양쪽의 행렬식을 구한다. $\det A^* = \overline{\det A}$이므로 [[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (3)에 의해 왼쪽은 $|\det A|^2$이다. 오른쪽은 에르미트 행렬로 쓴 민코프스키 공간의 (2)에 의해 $-q(\ell(v) + \ell(w))$이고, $\ell(v)$와 $\ell(w)$가 빛꼴이므로 $-2\eta(\ell(v), \ell(w))$이다. 둘이 같다는 것이 구하는 식이다.

**2.** $\ell(v)$의 시간 성분은 $\frac12\lVert v \rVert^2$이므로 $\ell(v) = \frac12\lVert v \rVert^2(1, y)$이고, 마찬가지로 $\ell(w) = \frac12\lVert w \rVert^2(1, y')$이다. 따라서
$$
\begin{aligned}
&\eta(\ell(v), \ell(w)) \\
&\quad = -\tfrac14\lVert v \rVert^2\lVert w \rVert^2\bigl(1 - \langle y, y' \rangle\bigr)
\end{aligned}
$$
이다. 1의 식과 견주면 구하는 식이 나온다.

**3.** $y$와 $y'$이 단위벡터이므로 $y' = -y$인 것은 정확히 $\langle y, y' \rangle = -1$일 때이다. 실제로 $\lVert y + y' \rVert^2 = 2 + 2\langle y, y' \rangle$이다. 2에 의해 이것은 $|\det A|^2 = \lVert v \rVert^2\lVert w \rVert^2$이라는 것과 같다.

한편 [[conjugate-transpose|켤레전치]]의 (5)의 (i)에 의해
$$
A^*A = \begin{pmatrix} \lVert v \rVert^2 & \langle w, v \rangle \\ \langle v, w \rangle & \lVert w \rVert^2 \end{pmatrix}
$$
이고, 양쪽의 행렬식에서
$$
|\det A|^2 = \lVert v \rVert^2\lVert w \rVert^2 - |\langle v, w \rangle|^2
$$
이다. 따라서 $|\det A|^2 = \lVert v \rVert^2\lVert w \rVert^2$인 것은 정확히 $\langle v, w \rangle = 0$일 때이다.

서로 반대인 두 방향은 $\mathbb{C}^2$에서는 직교하는 두 벡터이다. 각이 반으로 줄어 보이는 것은 $\langle y, y' \rangle = \cos\alpha$일 때 2의 왼쪽이 $\bigl(\sin\frac{\alpha}{2}\bigr)^2$이기 때문이다.
:::

:::exercise[대칭행렬 하나가 주는 부스트]
$N = \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}$이라 하자.

1. $H(u) = N^2$인 $u$를 구하고 $\Phi(N) = L_u$임을 보여라.
2. $L_u = L(\chi, \mathbf{e})$인 $\chi > 0$과 단위벡터 $\mathbf{e}$를 구하여라.
3. $N$이 정하는 뫼비우스 변환의 고정점을 구하고, 그 점에 대응하는 두 빛의 방향이 $\mathbf{e}$와 $-\mathbf{e}$임을 확인하여라.
:::

:::solution
**1.** $N \in SL_2(\mathbb{C})$이고
$$
N^2 = \begin{pmatrix} 5 & 3 \\ 3 & 2 \end{pmatrix}
$$
이다. $u_0 + u_1 = 5$, $u_0 - u_1 = 2$, $u_3 - iu_2 = 3$이므로 $u = (\frac72, \frac32, 0, 3)$이다. $q(u) = -\det N^2 = -1$이고 $u_0 > 0$이므로 $u$는 $q(u) = -1$인 미래 벡터이다. $\sqrt{2(1 + u_0)} = \sqrt{9} = 3$이므로
$$
\begin{aligned}
P(u) &= \tfrac13(I_2 + N^2) \\
&= \tfrac13\begin{pmatrix} 6 & 3 \\ 3 & 3 \end{pmatrix} = N
\end{aligned}
$$
이다. [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (2)에 의해 $\Phi(N) = L_u$이다.

**2.** $\mathbf{u} = \frac32(1, 0, 2)$이고 그 노름은 $\frac{3\sqrt5}{2}$이다. 따라서
$$
\mathbf{e} = \tfrac{1}{\sqrt5}(1, 0, 2)
$$
이고 $\cosh\chi = \frac72$, $\sinh\chi = \frac{3\sqrt5}{2}$이다. 더하면
$$
\exp(\chi) = \frac{7 + 3\sqrt5}{2} = \Bigl(\frac{3 + \sqrt5}{2}\Bigr)^2
$$
이므로 $\chi = 2\ln\frac{3 + \sqrt5}{2}$이다.

**3.** $N[1 : 0] = [2 : 1]$이므로 $[1 : 0]$은 고정점이 아니다. [[moebius-transformation|뫼비우스 변환]]의 (1)에 의해 $\jmath(z)$가 고정점인 것은 $z + 1 \ne 0$이고
$$
\frac{2z + 1}{z + 1} = z
$$
일 때, 곧 $z^2 - z - 1 = 0$일 때이다($z = -1$은 이 식의 해가 아니다). 해는
$$
\varphi = \frac{1 + \sqrt5}{2}, \quad -\frac1\varphi = \frac{1 - \sqrt5}{2}
$$
이다. $\varphi^2 = \varphi + 1$이므로 $\varphi^2 - 1 = \varphi$이고 $\varphi^2 + 1 = \varphi + 2 = \sqrt5\,\varphi$이다. [[celestial-sphere|천구와 뫼비우스 변환]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{Dir}(\jmath(\varphi)) &= \frac{1}{\sqrt5\,\varphi}(\varphi, 0, 2\varphi) \\
&= \mathbf{e}
\end{aligned}
$$
이다. $z = -1/\varphi$이면 분자와 분모에 $\varphi^2$을 곱하여
$$
\begin{aligned}
&\operatorname{Dir}(\jmath(-1/\varphi)) \\
&\quad = \frac{1}{1 + \varphi^2}(1 - \varphi^2, 0, -2\varphi) \\
&\quad = -\mathbf{e}
\end{aligned}
$$
이다.
:::

:::exercise[한 방향만 고정하는 변환의 묶음]
복소수 $s$에 대하여 $N_s = \begin{pmatrix} 1 & 0 \\ s & 1 \end{pmatrix}$이고 $\Lambda_s = \Phi(N_s)$라 하자.

1. $\Lambda_s\Lambda_t = \Lambda_{s+t}$임을 보이고 $\Lambda_se_0$을 구하여라.
2. $s \ne 0$이면 $\Lambda_s$가 포물형이고 고정하는 빛의 방향이 $-\mathbf{e}_1$뿐임을 보여라.
3. 빛의 방향이 $-\mathbf{e}_1$인 미래 빛꼴 벡터 $k$에서 $\Lambda_sk = k$임을 보여라.
4. $\Lambda_s$가 빛의 방향 $\mathbf{e}_1$을 옮긴 곳을 구하여라. $|s|$가 한없이 커지면 어디로 가까워지는가?
:::

:::solution
**1.** 행렬을 곱하면 $N_sN_t = N_{s+t}$이고, [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 (2)에 의해 $\Lambda_s\Lambda_t = \Lambda_{s+t}$이다. $u = \Lambda_se_0$이면
$$
H(u) = N_sN_s^* = \begin{pmatrix} 1 & \overline{s} \\ s & 1 + |s|^2 \end{pmatrix}
$$
이므로 $u_0 + u_1 = 1$, $u_0 - u_1 = 1 + |s|^2$, $u_3 + iu_2 = s$이다. 곧
$$
\begin{aligned}
\Lambda_se_0 = \bigl(&1 + \tfrac12|s|^2,\ -\tfrac12|s|^2, \\
&\operatorname{Im} s,\ \operatorname{Re} s\bigr)
\end{aligned}
$$
이다.

**2.** $s \ne 0$이면 $N_s$는 $I_2$도 $-I_2$도 아니므로 $\Lambda_s \ne I_4$이고, $\operatorname{tr} N_s = 2$이므로 $\Lambda_s$는 포물형이다. $N_s(0, 1) = (0, 1)$이므로 [[celestial-sphere|천구와 뫼비우스 변환]]의 (5)에 의해 $\Lambda_s$는 $\operatorname{Dir}([0 : 1]) = \operatorname{Dir}(\jmath(0)) = -\mathbf{e}_1$을 고정한다. [[classification-of-lorentz-transformations|로런츠 변환의 분류]]의 (2)에 의해 고정하는 방향은 이것뿐이다.

**3.** $k$는 $c\,\ell\bigl((0, 1)\bigr)$, $c > 0$이다. SL(2, ℂ)에서 로런츠 군으로의 (6)에 의해
$$
\begin{aligned}
\Lambda_sk &= c\,\ell\bigl(N_s(0, 1)\bigr) \\
&= c\,\ell\bigl((0, 1)\bigr) = k
\end{aligned}
$$
이다. 방향뿐 아니라 시간 성분도 그대로이다.

**4.** $\mathbf{e}_1 = \operatorname{Dir}([1 : 0])$이고 $N_s(1, 0) = (1, s)$이므로 옮긴 곳은 $\ell\bigl((1, s)\bigr)$의 빛의 방향이다. $-2\operatorname{Im}\overline{s} = 2\operatorname{Im} s$이므로 그것은
$$
\begin{aligned}
\frac{1}{1 + |s|^2}\bigl(&1 - |s|^2, \\
&2\operatorname{Im} s,\ 2\operatorname{Re} s\bigr)
\end{aligned}
$$
이다. $|s|$가 한없이 커지면 첫 성분은 $-1$로, 나머지 두 성분은 절댓값이 $2|s|/(1 + |s|^2)$ 이하이므로 $0$으로 수렴한다. 곧 고정된 방향 $-\mathbf{e}_1$로 가까워진다.
:::

:::exercise[제곱하면 바뀌는 유형]
$\Lambda \in \operatorname{SO}^{+}(1, 3)$, $\Lambda \ne I_4$이고 $\Lambda = \Phi(N)$, $N \in SL_2(\mathbb{C})$라 하자.

1. $\operatorname{tr}(N^2) = (\operatorname{tr} N)^2 - 2$임을 보여라.
2. $\Lambda^2 = I_4$인 것은 정확히 $\operatorname{tr} N = 0$일 때임을 보여라.
3. $\Lambda$가 포물형이거나 쌍곡형이면 $\Lambda^2$도 같은 유형임을 보여라.
4. $\Lambda$가 록소드롬형일 때, $\Lambda^2$이 록소드롬형이 아닌 것은 정확히 $\operatorname{tr} N$의 실수부가 $0$일 때이고 이때 $\Lambda^2$은 쌍곡형임을 보여라. 예를 하나 들어라.
:::

:::solution
$\tau = \operatorname{tr} N$으로 쓴다. $\Lambda^2 = \Phi(N^2)$이다.

**1.** $N = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$, $ad - bc = 1$로 쓰면
$$
\begin{aligned}
N^2 &= \begin{pmatrix} a^2 + bc & b(a + d) \\ c(a + d) & d^2 + bc \end{pmatrix} \\
&= \tau N - I_2
\end{aligned}
$$
이다. 마지막 등식에서 $a\tau - 1 = a^2 + ad - 1 = a^2 + bc$이고 $d$에서도 같다. 대각합을 구하면 $\tau^2 - 2$이다.

**2.** [[sl2c-to-lorentz-group|SL(2, ℂ)에서 로런츠 군으로]]의 (3)에 의해 $\Lambda^2 = I_4$인 것은 정확히 $N^2$이 $I_2$이거나 $-I_2$일 때이다. $\tau = 0$이면 $N^2 = -I_2$이다. 거꾸로 $N^2 = \varepsilon I_2$($\varepsilon = \pm1$)이면 $\tau N = (1 + \varepsilon)I_2$이다. $\tau \ne 0$이면 $N$은 $I_2$의 상수배이고, 행렬식이 $1$이므로 $N = \pm I_2$이다. 그러면 $\Lambda = I_4$가 되어 가정에 어긋난다. 따라서 $\tau = 0$이다.

**3.** 두 경우 모두 $\tau \ne 0$이므로 2에 의해 $\Lambda^2 \ne I_4$이고 유형을 말할 수 있다. 포물형이면 $\tau^2 = 4$이므로 $\operatorname{tr}(N^2) = 2$이고 $\Lambda^2$은 포물형이다. 쌍곡형이면 $\tau$가 실수이고 $\tau^2 > 4$이므로 $\operatorname{tr}(N^2) > 2$이고 $\Lambda^2$은 쌍곡형이다.

**4.** $\tau$가 실수가 아니므로 $\tau \ne 0$이고 $\Lambda^2 \ne I_4$이다. $\tau = \alpha + i\beta$($\beta \ne 0$)로 쓰면
$$
\operatorname{tr}(N^2) = \alpha^2 - \beta^2 - 2 + 2\alpha\beta i
$$
이다. 이것이 실수인 것은 정확히 $\alpha = 0$일 때이고, 실수가 아니면 $\Lambda^2$은 록소드롬형이다. $\alpha = 0$이면 $\operatorname{tr}(N^2) = -\beta^2 - 2 < -2$이므로 $\Lambda^2$은 쌍곡형이다.

예로 $N = \begin{pmatrix} 2i & 0 \\ 0 & -\frac{i}{2} \end{pmatrix}$을 들면 $\det N = 1$이고 $\tau = \frac32i$이다. $2i = \exp(\ln 2)\exp(i\pi/2)$이므로 [[sl2c-onto-the-lorentz-group|SL(2, ℂ)의 상과 부스트의 들어올림]]의 (5)에 의해
$$
\begin{aligned}
\Phi(N) &= K(2\ln 2, \pi), \\
\Phi(N)^2 &= K(4\ln 2, 2\pi) \\
&= L(4\ln 2, \mathbf{e}_1)
\end{aligned}
$$
이다. 반 바퀴 돌리기를 두 번 하면 회전이 사라지고 부스트만 남는다.
:::

:::exercise[천구의 두 원이 만나는 점]
$a, b \in \mathbb{R}^{1+3}$이 $q(a) = q(b) = 1$이고 $b \ne a$, $b \ne -a$라 하자.

1. $a$와 $b$가 일차독립이고, $W = \operatorname{span}(a, b)$가 공간꼴, 빛꼴, 시간꼴인 것은 각각 정확히 $|\eta(a, b)| < 1$, $|\eta(a, b)| = 1$, $|\eta(a, b)| > 1$일 때임을 보여라.
2. 두 원 $\operatorname{Cir}(a)$와 $\operatorname{Cir}(b)$가 만나는 점의 개수는 $|\eta(a, b)|$가 $1$보다 작으면 $2$, 같으면 $1$, 크면 $0$임을 보여라.
3. $0 < c < 1$일 때 $\{y \in \mathbb{S}^2 : y_1 = c\}$와 $\{y \in \mathbb{S}^2 : y_2 = c\}$가 만나는 점의 개수를 2로 구하여라.
:::

:::solution
$h = \eta(a, b)$로 쓴다.

**1.** $b = ta$이면 $1 = q(b) = t^2$이므로 $b = \pm a$가 되어 가정에 어긋난다. $a \ne 0$이므로 $a$와 $b$는 일차독립이다. $W$의 원소 $x = sa + tb$에서
$$
\begin{aligned}
q(x) &= s^2 + 2hst + t^2 \\
&= (s + ht)^2 + (1 - h^2)t^2
\end{aligned}
$$
이다.

- $|h| < 1$이면 $x \ne 0$인 모든 $x$에서 $q(x) > 0$이므로 $W$는 공간꼴이다.
- $|h| = 1$이면 $q(x) = (s + ht)^2 \ge 0$이므로 시간꼴 벡터가 없고, $s = -h$, $t = 1$인 $x \ne 0$에서 $q(x) = 0$이므로 $W$는 빛꼴이다.
- $|h| > 1$이면 $s = -h$, $t = 1$에서 $q(x) = 1 - h^2 < 0$이므로 $W$는 시간꼴이다.

$|h|$는 세 경우 가운데 꼭 하나이고 $W$의 종류도 꼭 하나이므로 거꾸로도 성립한다.

**2.** $y \in \mathbb{S}^2$가 두 원에 모두 있다는 것은 $(1, y)$가 $a$와 $b$에 모두 직교한다는 것, 곧 $(1, y) \in W^{\perp}$이라는 것이다. 빛꼴 벡터마다 그 실수배 가운데 시간 성분이 $1$인 것이 꼭 하나 있으므로, 만나는 점의 개수는 $W^{\perp}$에 있는 빛꼴 방향(서로 실수배인 것을 하나로 센다)의 개수이다. [[subspaces-of-minkowski-space|시간꼴·빛꼴·공간꼴 부분공간]]의 (1)에 의해 $\dim W^{\perp} = 4 - 2 = 2$이다. 같은 항목의 (2)에 의해 $W$가 공간꼴이면 $W^{\perp}$은 시간꼴이고, 빛꼴이면 빛꼴, 시간꼴이면 공간꼴이다. 2차원 부분공간의 빛꼴 방향은 같은 항목의 (5)에 의해 시간꼴이면 둘, 빛꼴이면 하나이고 공간꼴이면 없다. 1과 합치면 구하는 결과이다.

**3.** $a = \frac{1}{\sqrt{1 - c^2}}(c, 1, 0, 0)$, $b = \frac{1}{\sqrt{1 - c^2}}(c, 0, 1, 0)$으로 두면 $q(a) = q(b) = 1$이고 두 원은 $\operatorname{Cir}(a)$와 $\operatorname{Cir}(b)$이다.
$$
\eta(a, b) = -\frac{c^2}{1 - c^2}
$$
이고 그 절댓값이 $1$보다 작은 것은 $2c^2 < 1$일 때이다. 따라서 만나는 점은 $c < \frac{1}{\sqrt2}$이면 둘, $c = \frac{1}{\sqrt2}$이면 하나, $c > \frac{1}{\sqrt2}$이면 없다. $y_3^2 = 1 - 2c^2$을 직접 풀어도 같다.
:::

:::exercise[마음대로 보낼 수 없는 네 방향]
$y_1, y_2, y_3, y_4$가 천구의 서로 다른 네 점일 때
$$
\begin{aligned}
&\kappa(y_1, y_2, y_3, y_4) \\
&= \frac{(1 - \langle y_1, y_2 \rangle)(1 - \langle y_3, y_4 \rangle)}{(1 - \langle y_1, y_3 \rangle)(1 - \langle y_2, y_4 \rangle)}
\end{aligned}
$$
로 둔다.

1. $\Lambda \in \operatorname{O}^{+}(1, 3)$이고 $y'_j = \Lambda_{\mathbb{S}}(y_j)$이면 $\kappa(y'_1, y'_2, y'_3, y'_4) = \kappa(y_1, y_2, y_3, y_4)$임을 보여라.
2. 네 방향 $\mathbf{e}_1, -\mathbf{e}_1, \mathbf{e}_3, -\mathbf{e}_3$을 차례로 $\mathbf{e}_1, -\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3$으로 보내는 $\Lambda \in \operatorname{O}^{+}(1, 3)$이 없음을 보여라.
3. 2를 $\kappa$ 대신 천구의 원으로 다시 보여라.
4. $\mathbf{e}_1, -\mathbf{e}_1, \mathbf{e}_3$을 모두 고정하는 $\Lambda \in \operatorname{O}^{+}(1, 3)$을 모두 구하여라.
:::

:::solution
**1.** $y_i \ne y_j$이면 단위벡터이므로 $\langle y_i, y_j \rangle < 1$이고 $\kappa$의 분모는 $0$이 아니다. $\Lambda(1, y_j)$는 미래 빛꼴이고 빛의 방향이 $y'_j$이므로 $\Lambda(1, y_j) = \omega_j(1, y'_j)$인 $\omega_j > 0$이 있다. $\eta((1, y), (1, y')) = -(1 - \langle y, y' \rangle)$이므로 $\Lambda$가 $\eta$를 보존한다는 것에서
$$
1 - \langle y_i, y_j \rangle = \omega_i\omega_j\bigl(1 - \langle y'_i, y'_j \rangle\bigr)
$$
이다. $\kappa$의 분자와 분모에는 모두 $\omega_1\omega_2\omega_3\omega_4$가 한 번씩 곱해지므로 값이 같다.

**2.** 앞의 네 방향에서는 $\langle \mathbf{e}_1, -\mathbf{e}_1 \rangle = \langle \mathbf{e}_3, -\mathbf{e}_3 \rangle = -1$이고 나머지 두 내적은 $0$이므로
$$
\kappa = \frac{2 \cdot 2}{1 \cdot 1} = 4
$$
이다. 뒤의 네 방향에서는 $\langle \mathbf{e}_2, \mathbf{e}_3 \rangle = 0$이므로
$$
\kappa = \frac{2 \cdot 1}{1 \cdot 1} = 2
$$
이다. 1에 의해 그런 $\Lambda$는 없다.

**3.** 앞의 네 방향은 모두 원 $\{y \in \mathbb{S}^2 : y_2 = 0\}$에 있다. [[lorentz-transformations-of-the-celestial-sphere|로런츠 변환이 밤하늘에 하는 일]]의 (3)에 의해 그런 $\Lambda$가 있으면 뒤의 네 방향도 한 원에 있어야 한다. 그런데 $\mathbf{e}_1, -\mathbf{e}_1, \mathbf{e}_2$를 품는 원은 같은 항목의 (4)에 의해 $\{y \in \mathbb{S}^2 : y_3 = 0\}$ 하나뿐이고 $\mathbf{e}_3$은 여기에 없다.

**4.** $\det\Lambda = 1$이면 $\Lambda \in \operatorname{SO}^{+}(1, 3)$이고, 같은 항목의 (1)에서 세 점을 고정하는 원소는 하나뿐이므로 $\Lambda = I_4$이다. $\det\Lambda = -1$이라 하자. $M = \operatorname{diag}(1, 1, -1, 1)$은 $\operatorname{O}^{+}(1, 3)$의 원소이고 행렬식이 $-1$이며 세 방향을 고정한다. $M\Lambda$는 $\operatorname{SO}^{+}(1, 3)$의 원소이고 세 방향을 고정하므로 $I_4$이다. $M^2 = I_4$이므로 $\Lambda = M$이다. 따라서 구하는 것은 $I_4$와 $M$ 둘이다.
:::
