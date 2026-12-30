---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[제곱이 3 인 두 유리수 행렬을 잇는 행렬]
$M_{2 \times 2}(\mathbb{Q})$에서
$$
x = \begin{pmatrix} 0 & 3 \\ 1 & 0 \end{pmatrix}, \qquad
x' = \begin{pmatrix} 1 & 2 \\ 1 & -1 \end{pmatrix}
$$
라 하자.

1. $x$와 $x'$의 최소다항식을 구하고 두 행렬이 켤레임을 보여라.
2. $ux = x'u$인 $u \in M_{2 \times 2}(\mathbb{Q})$를 모두 구하여라.
3. 2의 $u$ 가운데 영행렬이 아닌 것은 모두 가역행렬임을 보여라.
:::

:::solution
**1.** 계산하면 $x^2 = 3I_2$이고 $x'^2 = 3I_2$이다. 두 행렬 모두 스칼라 행렬이 아니므로 최소다항식의 차수는 $2$ 이상이고, $X^2 - 3$을 나누므로 $m_x = m_{x'} = X^2 - 3$이다. $3$은 $3$으로 나누어떨어지지만 $9$로는 나누어떨어지지 않으므로, [[squares-in-p-adic-numbers|홀수인 p 의 제곱수]]의 (2)의 (ii)에 의해 $\mathbb{Q}_3$의 제곱이 아니고, 따라서 유리수의 제곱도 아니다. 곧 $X^2 - 3$은 $\mathbb{Q}$ 안에 근이 없는 이차식이므로 [[irreducible-polynomial|기약 다항식]]의 (5)에 의해 기약이다. [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (4)의 (i)에 의해 $x$와 $x'$은 켤레이다.

**2.** $u = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$라 하면
$$
\begin{aligned}
ux &= \begin{pmatrix} q & 3p \\ s & 3r \end{pmatrix}, \\
x'u &= \begin{pmatrix} p + 2r & q + 2s \\ p - r & q - s \end{pmatrix}
\end{aligned}
$$
이다. 첫째 열을 견주면 $q = p + 2r$, $s = p - r$이다. 이때 $q + 2s = 3p$이고 $q - s = 3r$이므로 둘째 열도 같다. 따라서 답은 유리수 $p$, $r$에 대한
$$
u = \begin{pmatrix} p & p + 2r \\ r & p - r \end{pmatrix}
$$
전체이다.

**3.** 계산하면
$$
\begin{aligned}
\det u &= p(p - r) - r(p + 2r) \\
&= (p - r)^2 - 3r^2
\end{aligned}
$$
이다. 이것이 $0$이라 하자. $r \ne 0$이면 $3 = \bigl((p - r)/r\bigr)^2$이 되어 1에서 본 것에 어긋난다. $r = 0$이면 $p^2 = 0$이므로 $p = 0$이다. 따라서 $u \ne O$이면 $\det u \ne 0$이고 $u$는 가역행렬이다.

이 결과는 스콜렘–뇌터 정리의 (1)의 (ii)로도 읽힌다. $u_0$이 $u_0xu_0^{-1} = x'$인 가역행렬이면 $ux = x'u$인 것은 $u_0^{-1}u$가 $x$와 교환하는 것과 같다. $x$의 중심화는 [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (1)의 (ii)에 의해 체 $\mathbb{Q}[x]$이므로, $u$ 전체는 $2$차원 공간 $u_0\mathbb{Q}[x]$이고 $0$이 아닌 것은 모두 가역이다.
:::

:::exercise[유한체 위에서 이차식의 근이 되는 행렬 세기]
$F$가 원소가 $q$개인 유한체이고 $f \in F[X]$가 모닉이며 차수가 $2$인 기약 다항식이라 하자. $\mathcal{X} = \{a \in M_{2 \times 2}(F) : f(a) = O\}$로 둔다.

1. $\mathcal{X} \ne \emptyset$이고 $\mathcal{X}$의 어느 두 원소도 켤레임을 보여라.
2. $|\mathcal{X}| = q^2 - q$임을 보여라.
3. $a^2 = -I_2$인 $a \in M_{2 \times 2}(\mathbb{Z}_3)$을 모두 적어라.
:::

:::solution
**1.** $f$가 기약이므로 $K = F[X]/fF[X]$는 체이고, $F$를 그 부분체로 보면 $[K : F] = 2$이다. [[subalgebras-of-matrix-algebras|행렬대수의 단순 부분대수]]의 (3)에서 $e = n = 2$이므로 $F$-대수 준동형 $K \to M_{2 \times 2}(F)$가 있다. $X + fF[X]$의 상을 $a$라 하면 $f(a) = O$이므로 $a \in \mathcal{X}$이다.

$a \in \mathcal{X}$이면 $m_a \mid f$이고 $\deg m_a \ge 1$이다. 둘 다 모닉이고 $f$가 기약이므로 $m_a = f$이다. 따라서 $\mathcal{X}$의 두 원소는 같은 기약 최소다항식을 갖고, [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (4)의 (i)에 의해 켤레이다.

**2.** $\mathcal{G}$를 $M_{2 \times 2}(F)$의 가역원의 군이라 하자. $f(uau^{-1}) = uf(a)u^{-1}$이므로 $u \cdot a = uau^{-1}$은 $\mathcal{G}$의 $\mathcal{X}$ 위의 작용이고, 1에 의해 $a \in \mathcal{X}$의 궤도는 $\mathcal{X}$ 전체이다. $a$의 안정자는 $a$와 교환하는 가역행렬 전체이다. $F[a]$는 $F[X]/fF[X]$와 동형인 체이고 $[F[a] : F] = 2 = \deg M_{2 \times 2}(F)$이므로, [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (1)의 (ii)에 의해 $a$의 중심화는 $F[a]$이다. 이것은 원소가 $q^2$개인 체이므로 안정자는 $F[a] - \{O\}$이고 원소가 $q^2 - 1$개이다.

$|\mathcal{G}|$를 구하자. $2 \times 2$ 행렬이 가역인 것은 정확히 두 열이 일차독립일 때이다([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)). 첫째 열은 $0$이 아닌 $q^2 - 1$개 가운데 하나이고, 그때마다 둘째 열은 첫째 열의 스칼라배 $q$개를 뺀 $q^2 - q$개 가운데 하나이다. 곧 $|\mathcal{G}| = (q^2 - 1)(q^2 - q)$이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (3)에 의해
$$
|\mathcal{X}| = \frac{(q^2 - 1)(q^2 - q)}{q^2 - 1} = q^2 - q
$$
이다.

**3.** $\mathbb{Z}_3$에서 제곱은 $0$과 $1$뿐이므로 $X^2 + 1$은 근이 없고, 이차식이므로 기약이다. 2에 의해 $a$는 정확히 $6$개이다. $a = \begin{pmatrix} s & t \\ r & -s \end{pmatrix}$이면 $a^2 = (s^2 + tr)I_2$이므로 $s^2 + tr = -1$인 것을 찾는다. $s = 0$이면 $tr = 2$이고 $s = \pm 1$이면 $tr = -2 = 1$이다. 따라서
$$
\begin{gathered}
\begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}, \quad
\begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}, \\
\begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}, \quad
\begin{pmatrix} 1 & 2 \\ 2 & 2 \end{pmatrix}, \\
\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \quad
\begin{pmatrix} 2 & 2 \\ 2 & 1 \end{pmatrix}
\end{gathered}
$$
의 여섯이 해이고, $6$개이므로 이것이 전부이다.
:::

:::exercise[부분체에서 사라지는 미분]
$A$가 체 $k$ 위의 중심 단순 대수이고 $n = \deg A$이며, $K$가 $[K : k] = n$인 $A$의 [[maximal-subfields|부분체]]라 하자. 모든 $z \in K$에서 $\delta(z) = 0$인 $A$의 미분 $\delta$ 전체를 $\mathcal{D}$라 하자. $\mathcal{D}$는 값마다의 덧셈과 스칼라배로 $k$ 위의 벡터공간이다.

1. $\delta \in \mathcal{D}$인 것은 정확히 모든 $x \in A$에서 $\delta(x) = cx - xc$인 $c \in K$가 있을 때임을 보여라.
2. $\dim_k \mathcal{D} = n - 1$임을 보여라.
3. $k = \mathbb{R}$, $A = \mathbf{H}$이고 $K = \{s + t\mathbf{i} : s, t \in \mathbb{R}\}$일 때 $\mathcal{D}$의 원소를 $\mathbf{1}$, $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$에서의 값으로 모두 적어라.
:::

:::solution
$c \in A$에 대하여 $\delta_c(x) = cx - xc$로 쓴다.

**1.** [[skolem-noether-theorem|스콜렘–뇌터 정리]]의 (5)에 의해 $A$의 미분은 정확히 $\delta_c$($c \in A$)이다. $\delta_c$가 $K$에서 $0$인 것은 정확히 $c$가 $K$의 모든 원소와 교환할 때, 곧 $c \in C_A(K)$일 때이다. $[K : k] = \deg A$이므로 [[maximal-subfields|나눗셈대수의 극대 부분체]]의 (1)의 (ii)에 의해 $C_A(K) = K$이다.

**2.** 1에 의해 $c$를 $\delta_c$로 보내는 함수 $K \to \mathcal{D}$는 전사이고 $k$-선형이다. 스콜렘–뇌터 정리의 (5)에 의해 $\delta_c = \delta_0$인 것은 정확히 $c \in k$일 때이므로 핵은 $k$이다. 따라서
$$
\begin{aligned}
\dim_k \mathcal{D} &= \dim_k K - \dim_k k \\
&= n - 1
\end{aligned}
$$
이다. $n = 1$이면 $A = k$이고 $\mathcal{D} = \{0\}$이다.

**3.** $\deg \mathbf{H} = 2$이고 $[K : \mathbb{R}] = 2$이므로 2에 의해 $\mathcal{D}$는 $1$차원이다. $c = s + t\mathbf{i}$이면 $\delta_c = t\,\delta_{\mathbf{i}}$이고, $\mathbf{i}\mathbf{j} - \mathbf{j}\mathbf{i} = 2\mathbf{k}$, $\mathbf{i}\mathbf{k} - \mathbf{k}\mathbf{i} = -2\mathbf{j}$이다. 따라서 $\mathcal{D}$의 원소는 실수 $t$에 대하여
$$
\begin{gathered}
\delta(\mathbf{1}) = \delta(\mathbf{i}) = 0, \\
\delta(\mathbf{j}) = 2t\mathbf{k}, \quad \delta(\mathbf{k}) = -2t\mathbf{j}
\end{gathered}
$$
인 $\mathbb{R}$-선형사상 전체이다.
:::

:::exercise[켤레인 두 원소의 중심화로 사원수를 복소수로 확대하기]
$A = M_{2 \times 2}(\mathbf{H})$에서
$$
\begin{gathered}
s = \begin{pmatrix} \mathbf{i} & 0 \\ 0 & \mathbf{i} \end{pmatrix}, \quad
t = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}, \\
u = \begin{pmatrix} 1 & -\mathbf{k} \\ -\mathbf{i} & \mathbf{j} \end{pmatrix}
\end{gathered}
$$
라 하자.

1. $u$가 가역원이고 $usu^{-1} = t$임을 보여라.
2. $C_A(s)$와 $C_A(t)$를 성분으로 나타내라.
3. 2를 써서 $\mathbf{H} \otimes_{\mathbb{R}} \mathbb{C} \cong M_{2 \times 2}(\mathbb{C})$임을 보여라.
:::

:::solution
**1.** $\mathbf{k}\mathbf{i} = \mathbf{j}$, $\mathbf{j}\mathbf{i} = -\mathbf{k}$이므로
$$
\begin{aligned}
us &= \begin{pmatrix} \mathbf{i} & -\mathbf{k}\mathbf{i} \\ -\mathbf{i}\mathbf{i} & \mathbf{j}\mathbf{i} \end{pmatrix}
= \begin{pmatrix} \mathbf{i} & -\mathbf{j} \\ 1 & -\mathbf{k} \end{pmatrix}, \\
tu &= \begin{pmatrix} \mathbf{i} & -\mathbf{j} \\ 1 & -\mathbf{k} \end{pmatrix}
\end{aligned}
$$
이다. 곧 $us = tu$이다. 첫째 행의 왼쪽에 $\mathbf{i}$를 곱해 둘째 행에 더하면 $\mathbf{i}(-\mathbf{k}) = \mathbf{j}$이므로
$$
\begin{pmatrix} 1 & 0 \\ \mathbf{i} & 1 \end{pmatrix} u
= \begin{pmatrix} 1 & -\mathbf{k} \\ 0 & 2\mathbf{j} \end{pmatrix}
$$
이다. $uz = 0$인 열 $z = (z_1, z_2)$에 대하여, 오른쪽 행렬에서 $2\mathbf{j}z_2 = 0$이고 $z_1 = \mathbf{k}z_2$이므로 $z = 0$이다. 따라서 $uw = O$인 $w \in A$는 $O$뿐이고, [[minimal-polynomial-in-a-finite-dimensional-algebra|유한차원 대수의 원소와 최소다항식]]의 (4)의 (i)에 의해 $u$는 가역원이다. $us = tu$에서 $usu^{-1} = t$이다.

**2.** 행렬 $(z_{p,q})$가 $s$와 교환하는 것은 정확히 모든 성분이 $\mathbf{i}z_{p,q} = z_{p,q}\mathbf{i}$를 만족할 때이다. $\mathbf{i}$와 교환하는 사원수는 [[quaternion|사원수]]의 (4)에 의해 정확히 $\alpha + \beta\mathbf{i}$($\alpha, \beta \in \mathbb{R}$)이다. 이 사원수 전체를 $K$라 하면 $K$는 $\mathbb{C}$와 동형인 체이고 $C_A(s) = M_{2 \times 2}(K)$이다.

$z = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면
$$
\begin{aligned}
zt &= \begin{pmatrix} b & -a \\ d & -c \end{pmatrix}, \\
tz &= \begin{pmatrix} -c & -d \\ a & b \end{pmatrix}
\end{aligned}
$$
이다. 둘이 같은 것은 정확히 $c = -b$이고 $d = a$일 때이므로
$$
C_A(t) = \Bigl\{\begin{pmatrix} a & b \\ -b & a \end{pmatrix} : a, b \in \mathbf{H}\Bigr\}
$$
이다.

**3.** $t = usu^{-1}$이므로 $x$를 $uxu^{-1}$로 보내는 $\mathbb{R}$-대수의 동형사상은 $C_A(s)$를 $C_A(t)$로 보낸다. 따라서 $C_A(t) \cong M_{2 \times 2}(K) \cong M_{2 \times 2}(\mathbb{C})$이다.

$C = C_A(t)$ 안에서 $B_1 = \{aI_2 : a \in \mathbf{H}\}$와 $B_2 = \{\alpha I_2 + \beta t : \alpha, \beta \in \mathbb{R}\}$은 부분대수이다. $B_1 \cong \mathbf{H}$이고, $t^2 = -I_2$이므로 $B_2 \cong \mathbb{C}$이다. $t$의 성분이 실수이므로 $B_1$의 원소와 $B_2$의 원소는 교환한다. $\dim_{\mathbb{R}} C = 8 = 4 \cdot 2$이고, $C$의 원소는 모두 $aI_2 + (-b)I_2\,t$로 쓰이므로 $B_1$의 원소와 $B_2$의 원소의 곱이 $C$를 생성한다. [[tensor-product-of-algebras|체 위의 대수의 텐서곱]]의 (6)에 의해 $B_1 \otimes_{\mathbb{R}} B_2 \cong C$이다. 그러므로
$$
\begin{aligned}
\mathbf{H} \otimes_{\mathbb{R}} \mathbb{C} &\cong C_A(t) \cong C_A(s) \\
&\cong M_{2 \times 2}(\mathbb{C})
\end{aligned}
$$
이다.
:::

:::exercise[차수가 서로소인 두 확대가 분해하는 대수]
$A$가 체 $k$ 위의 중심 단순 대수이고 $d = \deg A$라 하자. $\eta_1 : k \to K_1$과 $\eta_2 : k \to K_2$는 $1$을 $1$로 보내는 체 사이의 준동형이고, $K_i$는 $\eta_i(k)$의 유한 확대이며 $n_i = [K_i : \eta_i(k)]$이다.

1. $n_1$과 $n_2$가 서로소이고 $K_1$과 $K_2$가 모두 $A$를 분해하면 $A \cong M_{d \times d}(k)$임을 보여라. $n_1$, $n_2$와 $d$가 서로소라는 가정은 없다.
2. $D$가 $k$ 위의 $4$차원 중심 나눗셈대수이면 $n_1$이 홀수인 $K_1$은 $D$를 분해하지 못하고, $K_1$로 확대한 $D_{K_1}$은 다시 나눗셈환임을 보여라.
3. 1에서 $n_1$과 $n_2$가 서로소라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** [[central-simple-algebra|중심 단순 대수]]의 (1)에 의해 $A \cong M_{r \times r}(D)$인 자연수 $r$과 중심 나눗셈대수 $D$가 있다. [[splitting-by-a-finite-extension|유한 확대에서의 분해와 차수]]의 (4)에 의해 $K_1$과 $K_2$는 $D$도 분해한다. [[base-change-and-splitting|스칼라 확대와 브라우어 군]]의 (4)의 (i)에 의해 $\deg D$는 $n_1$과 $n_2$를 모두 나눈다. $n_1$과 $n_2$가 서로소이므로 $\deg D = 1$이고 $D = k$이다. 따라서 $A \cong M_{r \times r}(k)$이고, 차원을 견주면 $r = d$이다.

**2.** $\deg D = 2$이다. $K_1$이 $D$를 분해하면 스칼라 확대와 브라우어 군의 (4)의 (i)에 의해 $2$가 $n_1$을 나누어야 하므로 $n_1$이 홀수라는 것에 어긋난다. 따라서 $K_1$은 $D$를 분해하지 못한다. $D_{K_1}$은 중심 단순 대수의 (4)의 (iv)에 의해 $K_1$ 위의 $4$차원 중심 단순 대수이므로, $D_{K_1} \cong M_{m \times m}(E)$이고 $4 = m^2 \dim_{K_1} E$인 $m$과 중심 나눗셈대수 $E$가 있다. $m = 2$이면 $E = K_1$이 되어 $K_1$이 $D$를 분해하므로 안 된다. 따라서 $m = 1$이고 $D_{K_1}$은 나눗셈환이다.

**3.** $k = \mathbb{R}$, $A = \mathbf{H}$이고 $K_1 = K_2 = \mathbb{C}$라 하면 [[brauer-group-examples|브라우어 군의 예]]의 (3)의 (iv)에 의해 둘 다 $\mathbf{H}$를 분해하고 $n_1 = n_2 = 2$이다. 그러나 $\mathbf{H}$는 나눗셈환이므로 $M_{2 \times 2}(\mathbb{R})$과 동형이 아니다.
:::

:::exercise[사원수 성분의 네 행 행렬 안의 중심 단순 부분대수]
$A = M_{4 \times 4}(\mathbf{H})$라 하자. $A$의 부분대수 가운데 $\mathbb{R}$ 위의 중심 단순 대수인 것을 생각한다.

1. $m$이 자연수일 때 $M_{m \times m}(\mathbb{R})$과 동형인 부분대수가 $A$에 있는 것은 정확히 $m \in \{1, 2, 4\}$일 때임을 보이고, 그 중심화가 어떤 대수인지 구하여라.
2. $M_{m \times m}(\mathbf{H})$와 동형인 부분대수에 대하여 같은 물음에 답하여라.
3. $\deg M_{8 \times 8}(\mathbb{R}) = \deg A$이다. 1에서 $m = 8$이 빠지는 까닭을 브라우어 류로 설명하여라.
:::

:::solution
$\deg \mathbf{H} = 2$이므로 $\deg A = 8$이고, [[brauer-group|브라우어 군]]의 (1)의 (ii)에 의해 $[A] = [\mathbf{H}]$이다. $B$가 중심 단순인 부분대수이고 $C = C_A(B)$이면 [[centralizer-theorem|중심화 정리]]의 (4)와 브라우어 군의 (4)의 (iv)에 의해 $C$는 중심 단순 대수이고
$$
\begin{gathered}
\deg B \cdot \deg C = 8, \\
[\mathbf{H}] = [B][C]
\end{gathered}
$$
이다. 첫 식은 중심화 정리의 (1)의 $\dim_{\mathbb{R}} B \cdot \dim_{\mathbb{R}} C = 64$에서 나온다. [[brauer-group-examples|브라우어 군의 예]]의 (3)에 의해 $\operatorname{Br}(\mathbb{R}) = \{1, [\mathbf{H}]\}$이고, 중심 단순 대수는 차수와 류로 정해진다.

**1.** $B \cong M_{m \times m}(\mathbb{R})$이면 $[B] = 1$이므로 $[C] = [\mathbf{H}]$이고, 자연수 $r$에 대하여 $C \cong M_{r \times r}(\mathbf{H})$이다. 차수에서 $m \cdot 2r = 8$, 곧 $mr = 4$이다. 따라서 $m \in \{1, 2, 4\}$이고 중심화는 $M_{r \times r}(\mathbf{H})$, $r = 4/m$이다.

거꾸로 $mr = 4$이면 [[matrix-ring-over-a-ring|환 위의 행렬환]]의 (6)의 (i)에 의해 $A \cong M_{m \times m}(M_{r \times r}(\mathbf{H}))$이고, 성분이 실수의 스칼라 행렬인 것 전체는 $M_{m \times m}(\mathbb{R})$과 동형인 부분대수이다.

**2.** $B \cong M_{m \times m}(\mathbf{H})$이면 $[B] = [\mathbf{H}]$이고 $[\mathbf{H}] = [\mathbf{H}][C]$이므로 $[C] = 1$이다. 자연수 $r$에 대하여 $C \cong M_{r \times r}(\mathbb{R})$이고 차수에서 $2m \cdot r = 8$, 곧 $mr = 4$이다. 따라서 $m \in \{1, 2, 4\}$이고 중심화는 $M_{r \times r}(\mathbb{R})$, $r = 4/m$이다.

거꾸로 $mr = 4$이면 $A \cong M_{r \times r}(M_{m \times m}(\mathbf{H}))$이고, $x \in M_{m \times m}(\mathbf{H})$를 대각성분이 모두 $x$이고 나머지 성분이 $0$인 행렬로 보내는 단사 준동형의 상이 $M_{m \times m}(\mathbf{H})$와 동형인 부분대수이다.

**3.** $m = 8$이면 $\deg C = 1$이어야 하므로 $C = \mathbb{R}$이고 $[C] = 1$이다. 그러면 $[B][C] = 1$인데 $[A] = [\mathbf{H}] \ne 1$이므로 등식 $[A] = [B][C]$가 깨진다. 차수만 보면 $8$은 $8$을 나누지만, $B$와 $C$의 류의 곱이 $A$의 류가 되어야 한다는 조건이 이 경우를 막는다.
:::
