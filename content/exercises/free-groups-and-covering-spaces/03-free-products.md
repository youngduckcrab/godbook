---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[$S_3 \amalg \mathbb{Z}_4$에서 곱하고 위수 구하기]
$A = S_3$, $B = \mathbb{Z}_4$라 하고 $A \amalg B$에서
$$
\begin{gathered}
r = j_A((1\ 2\ 3)), \quad m = j_A((1\ 2)), \\
b = j_B([1])
\end{gathered}
$$
로 두자. $S_3$의 곱은 합성이고 오른쪽 것을 먼저 적용한다. 또
$$
x = r\,b\,m\,b^3\,r^2, \quad y = r\,b^2\,m
$$
이라 하자.

1. $xy$와 $yx$의 정규형의 길이를 구하라.
2. $x$, $y$, $xy$의 위수를 각각 구하거나 무한함을 보여라.
3. 자연수 $n$에 대하여 $y^n$의 정규형의 길이를 구하라.
:::

:::solution
$A \amalg B$의 항등원을 $e$로 쓴다. $r^3 = m^2 = b^4 = e$이다. $(1\ 2)(1\ 2\ 3)$은 $1$을 $1$로, $2$를 $3$으로, $3$을 $2$로 보내므로 $mr = j_A((2\ 3))$이다. 특히 $mr \ne e$이다.

**1.** 이웃한 같은 쪽의 원소를 합친다([[normal-form-in-free-products|자유곱의 정규형]]의 (3)).
$$
\begin{aligned}
xy &= r\,b\,m\,b^3\,(r^2 r)\,b^2\,m \\
&= r\,b\,m\,b^5\,m = r\,b\,m\,b\,m, \\
yx &= r\,b^2\,(mr)\,b\,m\,b^3\,r^2
\end{aligned}
$$
오른쪽에서는 이웃한 두 인수의 쪽이 다르고 항등원인 인수가 없다. 같은 항목의 (1)에 의해 이것이 정규형을 준다. 길이는 $xy$가 $5$, $yx$가 $7$이다.

**2.** *$x$.* $g = rb$로 두면 $g^{-1} = b^3r^2$이므로 $x = gmg^{-1}$이다. $m$의 위수는 $2$이고 켤레인 두 원소의 위수는 같으므로([[conjugacy-class|켤레류]]의 (4)) $x$의 위수는 $2$이다.

*$y$.* $mym^{-1} = (mr)\,b^2\,(m m^{-1}) = (mr)\,b^2$이다. $mr \ne e$이고 $b^2 \ne e$이므로 정규형의 (4)의 (i)에 의해 이 원소의 위수는 무한하다. 따라서 켤레인 $y$의 위수도 무한하다.

*$xy$.* $m(xy)m^{-1} = (mr)\,b\,m\,b$이다. 이것은 길이가 $4$이고 첫 기호와 끝 기호의 쪽이 다른 교대 열의 교대 곱이므로 정규형의 (4)의 (i)에 의해 위수가 무한하다. $xy$의 위수도 무한하다.

**3.** $y^n = r\,b^2\,\bigl((mr)\,b^2\bigr)^{n-1}\,m$이다. $n = 1$이면 $y$ 자신이고, $y^n$에 이 식을 쓰면
$$
\begin{aligned}
y^n y &= r\,b^2\,\bigl((mr)\,b^2\bigr)^{n-1}\,m\,r\,b^2\,m \\
&= r\,b^2\,\bigl((mr)\,b^2\bigr)^{n}\,m
\end{aligned}
$$
이므로 귀납법으로 모든 $n$에서 성립한다. 오른쪽은 이웃한 인수의 쪽이 다르고 항등원인 인수가 없으므로 정규형을 준다. 길이는 $2 + 2(n - 1) + 1 = 2n + 1$이다.
:::

:::exercise[핵에 위수가 유한한 원소가 있을 조건]
$A$, $B$, $G$가 군이고 $f : A \to G$, $g : B \to G$가 준동형이며 $h : A \amalg B \to G$가 둘을 합친 준동형이라 하자.

1. $f$와 $g$가 단사이면 $\operatorname{Ker} h$에서 위수가 유한한 원소는 항등원뿐임을 보여라.
2. $A$와 $B$가 유한군이면 1의 역도 성립함을 보여라. $A$나 $B$가 무한군일 때 역이 성립하지 않는 예를 들어라.
3. $\mathbb{Z}_2 \amalg \mathbb{Z}_3$에서 $A_4$로 가는 준동형 가운데, 핵에서 위수가 유한한 원소가 항등원뿐인 것은 몇 개인가? 그런 준동형은 모두 전사이고 핵의 지표가 $12$임을 보여라.
:::

:::solution
$G$의 항등원을 $e_G$로 쓴다.

**1.** $x \in \operatorname{Ker} h$의 위수가 유한하다고 하자. [[normal-form-in-free-products|자유곱의 정규형]]의 (5)에 의해 $x = ucu^{-1}$인 $u \in A \amalg B$와 $c \in j_A(A) \cup j_B(B)$가 있다. $h(c) = h(u)^{-1}h(x)h(u) = e_G$이다. $c = j_A(a)$이면 $f(a) = h(c) = e_G$이므로 $f$가 단사라는 데서 $a$는 항등원이고, $c$도 항등원이다. $c = j_B(b)$일 때도 $g$로 같은 말을 할 수 있다. 따라서 $x = uu^{-1}$은 항등원이다.

**2.** $A$와 $B$가 유한군이고 $f$가 단사가 아니라 하자. $f(a) = e_G$이고 $a \ne e_A$인 $a \in A$가 있다. $A$가 유한군이므로 $a$의 위수는 유한하다. [[free-product-of-groups|자유곱]]의 (1)에 의해 $j_A$는 단사인 준동형이므로 $j_A(a)$는 항등원이 아니고 위수가 유한하며, $h(j_A(a)) = f(a) = e_G$이다. 곧 $\operatorname{Ker} h$에 항등원이 아니고 위수가 유한한 원소가 있다. $g$가 단사가 아닐 때도 같다.

무한군의 예: $A = \mathbb{Z}$이고 $B$와 $G$가 자명군이라 하자. $f$는 단사가 아니다. $h$의 핵은 $A \amalg B$ 전체인데, 자유곱의 (9)에 의해 이 군은 $\mathbb{Z}$와 동형이므로 위수가 유한한 원소는 항등원뿐이다.

**3.** 자유곱의 (2)에 의해 준동형 $\mathbb{Z}_2 \amalg \mathbb{Z}_3 \to A_4$는 준동형의 쌍 $f : \mathbb{Z}_2 \to A_4$, $g : \mathbb{Z}_3 \to A_4$와 하나씩 짝지어진다. 1과 2에 의해 핵에 대한 조건은 $f$와 $g$가 둘 다 단사라는 것과 같다.

[[presentations-of-abelian-group-examples|순환군과 ℤ × ℤ 의 표시]]의 (1)의 (i)과 [[group-presentation|생성원과 관계로 정한 군]]의 (4)에 의해, 준동형 $\mathbb{Z}_n \to A_4$는 $[1]$의 상 $u$로 정해지고 $u$는 $u^n$이 항등원인 원소이면 무엇이든 된다. $n$이 소수이므로 $u$는 항등원이거나 위수가 $n$이고, 단사인 것은 정확히 $u$의 위수가 $n$일 때이다. [[alternating-group|교대군]]의 (5)에 의해 $A_4$에는 위수가 $2$인 원소가 $3$개, 위수가 $3$인 원소가 $8$개 있다. 따라서 조건을 만족하는 준동형은 $3 \cdot 8 = 24$개이다.

그런 $h$의 상 $H$에는 위수가 $2$인 원소와 $3$인 원소가 있다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $2$와 $3$은 $|H|$를 나누고, $|H|$는 $12$를 나누므로 $|H|$는 $6$이거나 $12$이다. [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 $|H| = 12$, 곧 $h$는 전사이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\operatorname{Ker} h$에 대한 몫군은 $A_4$와 동형이므로 핵의 지표는 $12$이다.
:::

:::exercise[$\mathbb{Z}_2 \amalg A$ 안의 $A \amalg A$]
$A$가 군이고 $s \in \mathbb{Z}_2 \amalg A$가 $\mathbb{Z}_2$의 $[1]$의 상이라 하자. $j : A \to \mathbb{Z}_2 \amalg A$를 딸린 준동형이라 하고, $s$를 $[1]$로, 모든 $j(a)$를 $[0]$으로 보내는 준동형을 $\theta : \mathbb{Z}_2 \amalg A \to \mathbb{Z}_2$라 하자.

1. $j_1(a)$를 $j(a)$로, $j_2(a)$를 $s\,j(a)\,s$로 보내는 준동형 $h : A \amalg A \to \mathbb{Z}_2 \amalg A$가 단사임을 보여라.
2. $h$의 상이 $\operatorname{Ker} \theta$임을 보여라. 따라서 $\operatorname{Ker} \theta \cong A \amalg A$이다.
3. $\mathbb{Z}_2 \amalg \mathbb{Z}_3$에 지표가 $2$이고 $\mathbb{Z}_3 \amalg \mathbb{Z}_3$과 동형인 부분군이 있음을 보여라. 이 부분군은 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$과 동형인가?
:::

:::solution
$s^2$은 항등원 $e$이므로 $s^{-1} = s$이다. 따라서 $a$를 $s\,j(a)\,s = s\,j(a)\,s^{-1}$으로 보내는 함수는 준동형이고, [[free-product-of-groups|자유곱]]의 (2)에 의해 $h$가 있다.

**1.** $w$가 $A$와 $A$의 길이 $n \ge 1$인 교대 열이고 그 첫째 성분이 차례로 $a_1, \dots, a_n$이라 하자. $a_i$는 모두 항등원이 아니고, 쪽은 $1$과 $2$가 번갈아 나온다. $w$에 대응하는 $\mathbb{Z}_2 \amalg A$에서의 곱은 $j(a_i)$들을 차례로 적고, 쪽이 $2$인 $j(a_i)$의 양옆에 $s$를 하나씩 붙인 것이다. 쪽이 $2$인 항은 이웃하지 않으므로 $s$끼리 이웃하지 않고, 이웃한 $j(a_i)$와 $j(a_{i+1})$ 가운데 정확히 하나가 쪽이 $2$이므로 그 사이에는 $s$가 정확히 하나 있다. 그러므로 이 곱은 $\mathbb{Z}_2$와 $A$의 길이가 $1$ 이상인 교대 열의 교대 곱이고, [[normal-form-in-free-products|자유곱의 정규형]]의 (2)의 (i)에 의해 $e$가 아니다. 같은 항목의 (2)의 (ii)에 의해 $h$는 단사이다.

**2.** $H$를 $h$의 상이라 하자. $H$는 $j(A) \cup s\,j(A)\,s$가 생성한다. $\theta(j(a)) = [0]$이고 $\theta(s\,j(a)\,s) = [1] + [0] + [1] = [0]$이므로 $H \subseteq \operatorname{Ker} \theta$이다.

$s$로 켤레를 만들면 $j(A)$와 $s\,j(A)\,s$가 서로 바뀌므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (9)에 의해 $sHs^{-1} = H$, 곧 $sH = Hs$이다. 따라서 $H \cup sH$는 곱과 역원에 대해 닫힌 부분군이다. 실제로 $u, v \in H$이면 $u(sv) = s(sus)v \in sH$, $(su)(sv) = (sus)v \in H$이고 $(su)^{-1} = u^{-1}s = s(su^{-1}s) \in sH$이다. 이 부분군은 $s$와 $j(A)$를 품고, 자유곱의 (1)에 의해 이것들이 $\mathbb{Z}_2 \amalg A$를 생성하므로 $H \cup sH = \mathbb{Z}_2 \amalg A$이다. $sH$의 원소의 $\theta$에서의 값은 $[1]$이므로 $\operatorname{Ker} \theta \subseteq H$이다. 그러므로 $H = \operatorname{Ker} \theta$이다. 1에 의해 $h$는 $A \amalg A$에서 $H$로의 동형사상이다.

**3.** $A = \mathbb{Z}_3$으로 두면 $\operatorname{Ker} \theta \cong \mathbb{Z}_3 \amalg \mathbb{Z}_3$이다. $\theta(s) = [1]$이므로 $\theta$는 전사이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)에 의해 $\operatorname{Ker} \theta$에 대한 몫군의 원소는 둘이다. 곧 지표는 $2$이다.

두 군은 동형이 아니다. [[free-product-examples|자유곱의 예]]의 (6)의 (i)에 의해 $\mathbb{Z}_2 \amalg \mathbb{Z}_3$에는 위수가 $2$인 원소가 있지만, $2 \nmid 3$이므로 $\mathbb{Z}_3 \amalg \mathbb{Z}_3$에는 없다.
:::

:::exercise[두 정수 행렬을 $M$과 $N$의 곱으로 쓰기]
$M$, $N$은 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]]의 행렬이고
$$
P = \begin{pmatrix} 3 & -7 \\ 1 & -2 \end{pmatrix}, \quad
Q = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}
$$
이라 하자.

1. $P$와 $Q$를 그 항목의 (5)의 꼴 $\delta\,N^{k_0} M N^{k_1} M \cdots M N^{k_n}$으로 써라.
2. $P$의 위수를 구하라.
3. $Q$의 위수가 무한함을 자유곱의 정규형으로 보여라.
:::

:::solution
$U = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$, $L = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$로 두자. $M^2 = N^3 = -I_2$이므로 $M^{-1} = -M$이고 $N^{-1} = -N^2$이다. 모듈러 군은 자유곱이다의 (2)에서 $U = NM^{-1}$이고 $L = (M^{-1}N)^{-1} = N^{-1}M$이므로
$$
\begin{gathered}
U = -NM, \quad L = -N^2M, \\
U^{-1} = MN^{-1} = -MN^2
\end{gathered}
$$
이다.

**1.** *$P$.* $P$의 첫째 행에서 둘째 행의 $2$배를 빼고, 이어서 둘째 열에 첫째 열의 $2$배를 더한다. 앞의 것은 왼쪽에 $U^{-2}$를, 뒤의 것은 오른쪽에 $U^2$을 곱하는 것이다.
$$
\begin{aligned}
U^{-2}P &= \begin{pmatrix} 1 & -3 \\ 1 & -2 \end{pmatrix}, \\
U^{-2}PU^2 &= \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix} = N
\end{aligned}
$$
따라서 $P = U^2NU^{-2}$이다. $U^2 = NMNM$이고 $U^{-2} = MN^2MN^2$이므로
$$
\begin{aligned}
P &= NMNM \cdot N \cdot MN^2MN^2 \\
&= N\,M\,N\,M\,N\,M\,N^2\,M\,N^2
\end{aligned}
$$
이다. $\delta = 1$, $n = 4$이고 $(k_0, \dots, k_4) = (1, 1, 1, 2, 2)$이다.

*$Q$.* $U^2L^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix} = Q$이다. $L^2 = N^2MN^2M$이므로
$$
Q = N\,M\,N\,M\,N^2\,M\,N^2\,M
$$
이다. $\delta = 1$, $n = 4$이고 $(k_0, \dots, k_4) = (1, 1, 2, 2, 0)$이다.

두 경우 모두 $k_1, \dots, k_{n-1}$은 $1$이나 $2$이므로 (5)의 꼴이고, 그 꼴은 하나뿐이다.

**2.** $P = U^2N(U^2)^{-1}$은 $N$과 켤레이다. $N$의 위수가 $6$이므로 $P$의 위수도 $6$이다([[conjugacy-class|켤레류]]의 (4)).

**3.** 모듈러 군은 자유곱이다의 (4)의 동형사상 $\Phi$에 대하여 $QE = \Phi(x)$이고
$$
x = t\,s\,t\,s\,t^2\,s\,t^2\,s
$$
이다. 오른쪽은 길이가 $8$이고 첫 기호와 끝 기호의 쪽이 다른 교대 열의 교대 곱이므로 [[normal-form-in-free-products|자유곱의 정규형]]의 (4)의 (i)에 의해 $x$의 위수는 무한하다. 따라서 $QE$의 위수도 무한하다. $Q^n = I_2$인 자연수 $n$이 있으면 $(QE)^n = E$가 되어 모순이므로 $Q$의 위수도 무한하다.
:::

:::exercise[$SL_2(\mathbb{Z})$를 융합곱으로 쓰기]
$\alpha : \mathbb{Z}_2 \to \mathbb{Z}_4$와 $\beta : \mathbb{Z}_2 \to \mathbb{Z}_6$을 $\alpha([1]) = [2]$, $\beta([1]) = [3]$인 준동형이라 하고, $\alpha$와 $\beta$에 대한 융합곱을 $W = \mathbb{Z}_4 \amalg_{\mathbb{Z}_2} \mathbb{Z}_6$이라 하자. $a$, $b$를 각각 $\mathbb{Z}_4$와 $\mathbb{Z}_6$의 $[1]$의 $W$에서의 상이라 하고, $M$, $N$은 [[modular-group-is-a-free-product|모듈러 군은 자유곱이다]]의 행렬이라 하자.

1. $a$를 $M$으로, $b$를 $N$으로 보내는 전사인 준동형 $h : W \to SL_2(\mathbb{Z})$가 있음을 보여라.
2. $h$가 동형사상임을 보여라.
3. $SL_2(\mathbb{Z})$의 아벨화가 $\mathbb{Z}_{12}$와 동형임을 보여라.
4. 정수 $k$에 대하여 $\begin{pmatrix} 1 & k \\ 0 & 1 \end{pmatrix}$가 $SL_2(\mathbb{Z})$의 교환자 부분군에 속하는 것은 정확히 $12 \mid k$일 때임을 보여라.
:::

:::solution
**1.** $M^4 = N^6 = I_2$이므로 $[1]$을 $M$으로 보내는 준동형 $\mathbb{Z}_4 \to SL_2(\mathbb{Z})$와 $[1]$을 $N$으로 보내는 준동형 $\mathbb{Z}_6 \to SL_2(\mathbb{Z})$가 있다. $[1] \in \mathbb{Z}_2$에서 앞의 것과 $\alpha$의 합성은 $M^2 = -I_2$, 뒤의 것과 $\beta$의 합성은 $N^3 = -I_2$로 같다. [[amalgamated-product|융합곱]]의 (2)와 (5)에 의해 $h$가 있고, 상은 $\langle \{M, N\} \rangle$이며, 모듈러 군은 자유곱이다의 (3)에 의해 이것은 $SL_2(\mathbb{Z})$이다.

**2.** $z = a^2$으로 두자. 융합곱의 (1)에 의해 $z = b^3$이고 $a$와 $b$는 $W$를 생성한다. $z$는 $a$와도 $b$와도 교환되므로 $W$의 모든 원소와 교환되고, $z^2 = a^4$은 항등원이다. 따라서 $Z = \{1, z\}$는 $W$의 정규부분군이다. 여기서 $1$은 $W$의 항등원이다.

몫군 $W/Z$에서 $(aZ)^2 = Z$이고 $(bZ)^3 = Z$이므로 $s$를 $aZ$로, $t$를 $bZ$로 보내는 준동형 $\mathbb{Z}_2 \amalg \mathbb{Z}_3 \to W/Z$가 있다. $a$와 $b$가 $W$를 생성하므로 이 준동형은 전사이다. 그러므로 [[free-product-examples|자유곱의 예]]의 (4)의 (i)에 의해, 모든 $x \in W$는
$$
x = z^{\epsilon}\,b^{k_0}\,a\,b^{k_1}\,a \cdots a\,b^{k_n}
$$
꼴이다. 여기서 $\epsilon \in \{0, 1\}$, $n \ge 0$, $k_0, k_n \in \{0, 1, 2\}$, $k_1, \dots, k_{n-1} \in \{1, 2\}$이다.

$h(x) = I_2$라 하자. $h(z) = -I_2$이므로
$$
\begin{aligned}
I_2 = (-1)^{\epsilon}\,&N^{k_0}\,M\,N^{k_1}\,M \\
&\cdots M\,N^{k_n}
\end{aligned}
$$
이다. $I_2 = 1 \cdot N^0$도 같은 꼴이므로 모듈러 군은 자유곱이다의 (5)의 유일성에 의해 $n = 0$, $k_0 = 0$이고 $(-1)^{\epsilon} = 1$, 곧 $\epsilon = 0$이다. 따라서 $x = 1$이고 $h$는 단사이다. 1과 함께 $h$는 동형사상이다.

**3.** $W$의 아벨화 $V = W/\langle \operatorname{Comm}(W) \rangle$를 구한다. $a$, $b$의 $V$에서의 상을 $\bar a$, $\bar b$로 쓰고 $V$를 덧셈으로 쓰면 $4\bar a = 0$, $6\bar b = 0$, $2\bar a = 3\bar b$이다. $c = \bar a - \bar b$로 두면
$$
\begin{gathered}
2c = 2\bar a - 2\bar b = 3\bar b - 2\bar b = \bar b, \\
3c = c + 2c = \bar a
\end{gathered}
$$
이다. 따라서 $V$는 $c$가 생성하는 순환군이고 $12c = 6\bar b = 0$이므로 $|V| \le 12$이다.

거꾸로 $4 \cdot [3] = [0]$, $6 \cdot [2] = [0]$, $2 \cdot [3] = 3 \cdot [2]$가 $\mathbb{Z}_{12}$에서 성립하므로 융합곱의 (2)에 의해 $a$를 $[3]$으로, $b$를 $[2]$로 보내는 준동형 $W \to \mathbb{Z}_{12}$가 있다. $\mathbb{Z}_{12}$는 아벨군이므로 이것은 $\langle \operatorname{Comm}(W) \rangle$ 위에서 $[0]$이고, 준동형 $\psi : V \to \mathbb{Z}_{12}$를 유도한다([[homomorphism-through-a-quotient|몫군을 거치는 준동형]]의 (1)). $\psi(c) = [3] - [2] = [1]$이므로 $\psi$는 전사이고, $|V| \le 12$이므로 전단사이다. 2에 의해 $SL_2(\mathbb{Z}) \cong W$이므로 그 아벨화도 $\mathbb{Z}_{12}$와 동형이다.

**4.** 3의 동형을 $h$로 옮기면, $M$을 $[3]$으로, $N$을 $[2]$로 보내는 준동형 $\chi : SL_2(\mathbb{Z}) \to \mathbb{Z}_{12}$가 있고 그 핵은 $SL_2(\mathbb{Z})$의 교환자 부분군이다. $U = \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$이라 하면 모듈러 군은 자유곱이다의 (2)에 의해 $U = NM^{-1}$이므로 $\chi(U) = [2] - [3] = [-1]$이다. 문제의 행렬은 $U^k$이고 $\chi(U^k) = [-k]$이다. 이것이 $[0]$인 것은 정확히 $12 \mid k$일 때이다.
:::

:::exercise[두 군을 넓힐 때 자유곱과 융합곱의 차이]
$A$, $B$, $A'$, $B'$이 군이고 $f : A \to A'$과 $g : B \to B'$이 단사인 준동형이라 하자.

1. 준동형 $f \amalg g : A \amalg B \to A' \amalg B'$이 단사임을 보여라.
2. $A' = S_4$라 하고
   $$
   \begin{aligned}
   A &= \{i,\ (1\ 2),\ (3\ 4), \\
   &\qquad (1\ 2)(3\ 4)\}, \\
   C &= \{i, (1\ 2)\}
   \end{aligned}
   $$
   라 하자. $i$는 항등치환이고 $B$는 자명군이다. 포함 함수 $C \to A$와 $C \to A'$, 자명한 준동형 $C \to B$로 융합곱 $A \amalg_C B$와 $A' \amalg_C B$를 만든다. 두 군의 원소의 개수를 구하라.
3. 다음 주장을 판정하라. "$f$와 $g$가 단사이고 $C$를 그대로 두면, $f$와 $g$가 주는 준동형 $A \amalg_C B \to A' \amalg_C B'$도 단사이다."
:::

:::solution
**1.** $f \amalg g$는 $j_{A'} \circ f$와 $j_{B'} \circ g$를 합친 준동형이다([[free-product-of-groups|자유곱]]의 (6)). $w$가 $A$와 $B$의 길이가 $1$ 이상인 교대 열이라 하자. 각 기호의 첫째 성분을 $f$나 $g$로 옮기면, $f$와 $g$가 단사이므로 항등원이 아닌 원소는 항등원이 아닌 원소로 가고 쪽은 그대로이다. 그래서 옮긴 것은 $A'$과 $B'$의 같은 길이의 교대 열이고, 그 교대 곱은 [[normal-form-in-free-products|자유곱의 정규형]]의 (2)의 (i)에 의해 항등원이 아니다. 같은 항목의 (2)의 (ii)에 의해 $f \amalg g$는 단사이다.

**2.** $B$가 자명군이므로 [[amalgamated-product|융합곱]]의 (7)의 (i)에 의해
$$
\begin{aligned}
A \amalg_C B &\cong A/\operatorname{Ncl}_A(C), \\
A' \amalg_C B &\cong S_4/\operatorname{Ncl}_{S_4}(C)
\end{aligned}
$$
이다.

$(1\ 2)$와 $(3\ 4)$는 교환되므로 $A$는 원소가 $4$개인 아벨군이고, [[normal-closure|정규닫힘]]의 (8)에 의해 $\operatorname{Ncl}_A(C) = C$이다. 따라서 $A \amalg_C B$의 원소는 $4/2 = 2$개이다.

$\operatorname{Ncl}_{S_4}(C)$는 $(1\ 2)$를 품는 정규부분군이므로 $(1\ 2)$의 켤레를 모두 품는다. [[conjugate-of-a-cycle|순환치환의 켤레]]의 (3)에 의해 이것은 $S_4$의 호환 전체이고, [[product-of-transpositions|호환의 곱으로 나타내기]]의 (2)에 의해 $S_4$의 모든 원소는 호환의 곱이다. 따라서 $\operatorname{Ncl}_{S_4}(C) = S_4$이고 $A' \amalg_C B$의 원소는 $1$개이다.

**3.** 거짓이다. 2에서 $f : A \to A'$을 포함 함수, $B' = B$, $g$를 항등함수로 두면 둘 다 단사이다. 융합곱의 (8)이 주는 준동형 $A \amalg_C B \to A' \amalg_C B$는 원소가 $2$개인 군에서 원소가 $1$개인 군으로 가므로 단사가 아니다. $C$를 지우는 일이 큰 군 $A'$에서는 $C$의 더 많은 켤레를 함께 지우기 때문이다.
:::
