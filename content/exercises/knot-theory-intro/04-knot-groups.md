---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[아벨군으로 가는 준동형의 수]
$D$를 다이어그램, $\ell$을 $D$의 성분의 수, $G$를 유한군이라 하자.

1. $G$가 아벨군이면 준동형 $\operatorname{KG}(D) \to G$는 정확히 $|G|^{\ell}$개임을 보여라.
2. $D$가 매듭 다이어그램이면, 준동형 $\operatorname{KG}(D) \to G$ 가운데 상이 아벨군인 것은 정확히 $|G|$개임을 보여라. $G$는 아벨군이 아니어도 된다.
3. 매듭 다이어그램 $D$에서 준동형 $\operatorname{KG}(D) \to G$가 $|G|$개보다 많으면 $\operatorname{KG}(D)$는 아벨군이 아님을 보여라.
4. 2에서 매듭 다이어그램이라는 가정이 필요함을 $\bigcirc\bigcirc$와 $G = S_3$에서 보여라.
:::

:::solution
**1.** [[group-of-a-link-diagram|다이어그램의 군]]의 (1)에 의해 준동형의 개수는 $\operatorname{Conj}(G)$-색칠의 개수이다. $G$가 아벨군이면 [[quandle|퀀들]]의 (4)에 의해 $\operatorname{Conj}(G)$는 자명한 퀀들이고, [[quandle-coloring|퀀들 색칠]]의 (5)에 의해 색칠은 $|G|^{\ell}$개이다.

**2.** $f : \operatorname{KG}(D) \to G$의 상이 아벨군이라 하자. 매듭 다이어그램에서는 모든 변이 한 성분에 있으므로 다이어그램의 군의 (4)에 의해 변의 생성원 $\xi_D(p)$는 모두 서로 켤레이다. 그러면 $f(\xi_D(p))$도 상 안에서 서로 켤레이고, 상이 아벨군이므로 모두 같은 원소 $g$이다. 곧 $f$에 대응하는 색칠은 색 $g$의 상수 색칠이다.

거꾸로 $g \in G$마다 색 $g$의 상수 색칠이 있고(퀀들 색칠의 (1)), 이에 대응하는 준동형은 모든 변의 생성원을 $g$로 보낸다. [[group-presentation|생성원과 관계로 정한 군]]의 (2)에 의해 변의 생성원이 $\operatorname{KG}(D)$를 생성하므로 상은 $\langle g \rangle$이고 아벨군이다. $g$가 다르면 상수 색칠이 다르므로 이런 준동형은 정확히 $|G|$개이다.

**3.** $\operatorname{KG}(D)$가 아벨군이면 모든 준동형의 상이 아벨군이므로 2에 의해 준동형은 정확히 $|G|$개이다. 그보다 많으면 $\operatorname{KG}(D)$는 아벨군이 아니다.

**4.** $\bigcirc\bigcirc$에는 교차점이 없으므로 $\operatorname{KG}(\bigcirc\bigcirc)$는 랭크가 $2$인 자유군이고(다이어그램의 군의 (5)), 준동형은 두 변의 색의 쌍 $(g, h) \in S_3 \times S_3$과 하나씩 대응한다. 상이 아벨군인 것은 정확히 $gh = hg$일 때이다. $h$가 항등원이면 모든 $g$에서 그러하고, $h = g = (1\ 2)$일 때도 그러하다. 따라서 상이 아벨군인 준동형이 적어도 $7$개 있고, 이것은 $|S_3| = 6$보다 많다.
:::

:::exercise[네 번 꼬인 두 가닥의 군]
코드가 다음과 같은 다이어그램을 $E$라 하자.

> (O1+ U2+ O3+ U4+)(U1+ O2+ U3+ O4+)

1. $\overline{x}$를 $\xi_E(1_o)$로, $\overline{u}$를 $\xi_E(1_u)$로 보내는 동형사상 $\langle x, u \mid xuxu = uxux \rangle \to \operatorname{KG}(E)$가 있음을 보여라.
2. $w = (\overline{x}\,\overline{u})^2$이 이 군의 중심에 있고 위수가 무한함을 보여라.
3. 이면체군 $D_4$로 가는 준동형을 써서 이 군이 아벨군이 아님을 보여라. 호프 연환의 다이어그램 $H$에 관하여 무엇을 알 수 있는가?
:::

:::solution
**1.** $G$를 군이라 하고 $\operatorname{Conj}(G)$-색칠을 구하자. 위 통과에서는 색이 그대로이므로 변 $4_u$, $1_o$의 색을 $x$, $1_u$, $2_o$의 색을 $u$, $2_u$, $3_o$의 색을 $x'$, $3_u$, $4_o$의 색을 $y$라 할 수 있다. [[quandle-coloring|퀀들 색칠]]의 (6)에 의해 네 교차점의 조건은 차례로 다음과 같다.

- 교차점 1: $u = x^{-1}yx$, 곧 $y = xux^{-1}$
- 교차점 2: $x' = u^{-1}xu$
- 교차점 3: $y = x'^{-1}ux'$, 곧 $x'y = ux'$
- 교차점 4: $x = y^{-1}x'y$, 곧 $x' = yxy^{-1}$

앞의 둘이 $y$와 $x'$을 $x$와 $u$로 정한다. 이것을 3에 넣으면 왼쪽은 $u^{-1}xu \cdot xux^{-1}$, 오른쪽은 $u \cdot u^{-1}xu = xu$이다. 양변의 왼쪽에 $u$를, 오른쪽에 $x$를 곱하면 $xuxu = uxux$이다. 4에 넣으면
$$
\begin{aligned}
u^{-1}xu &= xux^{-1} \cdot x \cdot xu^{-1}x^{-1} \\
&= xuxu^{-1}x^{-1}
\end{aligned}
$$
이고, 왼쪽에 $u$를, 오른쪽에 $xu$를 곱하면 역시 $xuxu = uxux$이다. 곱한 것은 되돌릴 수 있으므로 3과 4는 각각 이 등식과 같은 조건이다.

따라서 색칠에 변 $1_o$와 $1_u$의 색을 대응시키는 함수는, 모든 군 $G$에서 색칠 전체로부터 관계 $xuxu = uxux$를 지키는 함수 전체로의 전단사이다. [[group-of-a-link-diagram|다이어그램의 군]]의 (7)에 의해 구하는 동형사상이 있다.

**2.** 윗줄을 생략하고 쓰자. $w = xuxu = uxux$이므로
$$
\begin{aligned}
xw &= x(uxux) = (xuxu)x = wx, \\
uw &= u(xuxu) = (uxux)u = wu
\end{aligned}
$$
이다. $w$가 두 생성원과 교환되므로 모든 원소와 교환되고, 중심에 있다. 변 $1_o$와 $1_u$는 다른 성분에 있으므로 [[abelianization-of-link-group|다이어그램의 군의 아벨화]]의 (1)의 준동형 $\operatorname{ab}_E$에서 $w$의 값은 $2e_1 + 2e_2$이다. $m$이 자연수이면 $w^m$의 값은 $2me_1 + 2me_2 \ne 0$이므로 $w^m$은 항등원이 아니다.

**3.** $x$를 $s$로, $u$를 $rs$로 보내자. [[dihedral-group|이면체군]]의 (3)에 의해 $xu$의 값은 $s \cdot rs = r^{-1}$, $ux$의 값은 $rs \cdot s = r$이다. $n = 4$에서 $r^{-2} = r^2$이므로 관계 $(xu)^2 = (ux)^2$을 지키고, [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해 준동형이 정해진다. $r^{-1} \ne r$이므로 $x$와 $u$의 값은 교환되지 않고, 이 군은 아벨군이 아니다.

[[link-group-examples|군이 가르는 것과 가르지 못하는 것]]의 (4)에 의해 $\operatorname{KG}(H) \cong \mathbb{Z} \times \mathbb{Z}$는 아벨군이다. 두 군이 동형이 아니므로 [[group-is-invariant|군은 불변량이다]]의 (2)의 (i)에 의해 $E$와 $H$는 동치가 아니다.
:::

:::exercise[$T_q$의 군과 이면체군]
홀수인 자연수 $q$마다 $T_q$를 [[determinant-of-a-link-diagram|다이어그램의 행렬식]]의 (7)의 매듭 다이어그램이라 하자. $\operatorname{dt}(T_q) = q$이다.

1. $q$, $n$이 자연수이고 $q$가 홀수, $n \ge 3$일 때 준동형 $\operatorname{KG}(T_q) \to D_n$은 정확히 $n \cdot \gcd(n, q) + n$개임을 보여라.
2. $q$와 $q'$이 서로 다른 양의 홀수이면 $\operatorname{KG}(T_q)$와 $\operatorname{KG}(T_{q'})$이 동형이 아님을 보여라.
3. $p$가 홀수인 소수이면 전사인 준동형 $\operatorname{KG}(T_p) \to D_p$는 정확히 $p^2 - p$개임을 보여라.
:::

:::solution
**1.** [[dihedral-homomorphisms-and-colorings|이면체군으로 가는 준동형과 색칠]]의 (4)의 (i)에 의해 개수는 $|\operatorname{Fox}_n(T_q)| + n$이다. 다이어그램의 행렬식의 (7)에 의해 $\operatorname{CM}(T_q) \cong \mathbb{Z}/q\mathbb{Z} \oplus \mathbb{Z}$이므로 [[coloring-matrix-and-module|색칠 행렬과 색칠 가군]]의 (8)에 의해 $|\operatorname{Fox}_n(T_q)| = n \cdot \gcd(n, q)$이다. $q = 1$이면 색칠 가군이 $\mathbb{Z}$와 동형이고 식은 $n$으로 역시 맞는다.

**2.** $q < q'$이라 해도 된다. $q'$은 $1$보다 큰 홀수이므로 $q' \ge 3$이고 $n = q'$으로 1을 쓸 수 있다. $D_{q'}$으로 가는 준동형은 $\operatorname{KG}(T_{q'})$에서 $q' \cdot q' + q'$개이다. $\operatorname{KG}(T_q)$에서는 $q' \cdot \gcd(q', q) + q'$개이고, $\gcd(q', q) \le q < q'$이므로 앞의 것보다 적다. 동형인 두 군에서는 한 유한군으로 가는 준동형의 수가 같으므로 두 군은 동형이 아니다.

**3.** 준동형은 이면체군으로 가는 준동형과 색칠의 (4)의 (i)에 의해 모든 변의 생성원을 반사로 보내거나 모두 같은 회전으로 보낸다. 뒤의 것은 상이 회전으로만 이루어지므로 전사가 아니다. 앞의 것은 $\lambda \in \operatorname{Fox}_p(T_p)$에 대한 $f_\lambda$이고, 같은 항목의 (3)의 (ii)에 의해 전사인 것은 정확히 $H_\lambda = \mathbb{Z}_p$일 때이다. $\lambda$가 자명하면 $H_\lambda = \{[0]\}$이다. $\lambda$가 자명하지 않으면 $H_\lambda$는 $[0]$이 아닌 원소를 갖는 $\mathbb{Z}_p$의 부분군이고, 그 원소의 개수가 [[lagrange-theorem|라그랑주 정리]]에 의해 소수 $p$를 나누므로 $H_\lambda = \mathbb{Z}_p$이다. 따라서 전사인 준동형의 수는 자명하지 않은 $p$-색칠의 수 $p \cdot p - p$이다.
:::

:::exercise[세잎매듭의 군을 행렬로 셈하기]
$T$, $x$, $y$와 준동형 $\rho : \operatorname{KG}(T) \to SL_2(\mathbb{Z})$를 [[trefoil-group|세잎매듭의 군]]의 것이라 하자.

1. $\rho(xy)$와 $\rho(xyx)$를 구하고 두 행렬의 위수를 구하여라. $xy$와 $xyx$의 위수는 얼마인가?
2. $g = xy^{-1}$, $h = y^{-1}x$라 하자. $g$와 $h$가 $\operatorname{KG}(T)$의 교환자 부분군에 있음을 보여라.
3. $g$의 위수가 무한하고 $gh \ne hg$임을 보여라. $\operatorname{KG}(T)$의 교환자 부분군은 아벨군인가?
:::

:::solution
**1.** 세잎매듭의 군의 (5)의 값을 곱하면
$$
\begin{aligned}
\rho(xy) &= \begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ -1 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}, \\
\rho(xyx) &= \begin{pmatrix} 0 & 1 \\ -1 & 1 \end{pmatrix}\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix} \\
&= \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}
\end{aligned}
$$
이다. $P = \rho(xy)$라 하면 $P^2 = \begin{pmatrix} -1 & 1 \\ -1 & 0 \end{pmatrix}$이고 $P^3 = -I_2$이다. 따라서 $P^6 = I_2$이고 $P^2 \ne I_2$, $P^3 \ne I_2$이므로 $P$의 위수는 $6$이다. $P' = \rho(xyx)$는 $P'^2 = -I_2$이므로 위수가 $4$이다.

$xy$와 $xyx$의 위수는 무한하다. [[abelianization-of-link-group|다이어그램의 군의 아벨화]]의 (3)의 $h_T$에서 두 원소의 값은 $2$와 $3$이고, $m$이 자연수이면 $m$제곱의 값 $2m$과 $3m$이 $0$이 아니기 때문이다.

**2.** $h_T(g) = 1 - 1 = 0$이고 $h_T(h) = -1 + 1 = 0$이다. $T$가 매듭 다이어그램이므로 다이어그램의 군의 아벨화의 (3)에 의해 $h_T$의 핵은 교환자 부분군이다.

**3.** $\rho(y)^{-1} = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}$이므로
$$
\begin{aligned}
\rho(g) &= \begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}, \\
\rho(h) &= \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}
\end{aligned}
$$
이다. 네 성분이 모두 양의 정수인 두 행렬의 곱도 그러하므로, 자연수 $m$에 대한 귀납으로 $\rho(g)^m$의 네 성분은 모두 양의 정수이다. $I_2$에는 $0$인 성분이 있으므로 $\rho(g^m) \ne I_2$이고 $g^m$은 항등원이 아니다. 따라서 $g$의 위수는 무한하다.

또
$$
\begin{aligned}
\rho(gh) &= \begin{pmatrix} 3 & 4 \\ 2 & 3 \end{pmatrix}, \\
\rho(hg) &= \begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix}
\end{aligned}
$$
이므로 $gh \ne hg$이다. 2에 의해 $g$와 $h$는 교환자 부분군의 원소이므로 교환자 부분군은 아벨군이 아니다.
:::

:::exercise[8자 매듭의 군에서 교대군 A₄로]
$F$를 8자 매듭의 다이어그램이라 하고, $\operatorname{KG}(F)$의 생성원 $a$, $c$를 [[link-group-examples|군이 가르는 것과 가르지 못하는 것]]의 (1)의 것이라 하자.

1. $a$를 $(1\ 2\ 3)$으로, $c$를 $(1\ 4\ 2)$로 보내는 준동형 $f : \operatorname{KG}(F) \to A_4$가 있음을 보여라.
2. $f$가 전사임을 보여라.
3. $a$를 $(1\ 2\ 3)$으로, $c$를 $(1\ 2\ 4)$로 보내는 준동형 $\operatorname{KG}(F) \to A_4$는 없음을 보여라.
4. 군이 가르는 것과 가르지 못하는 것의 (2)에 의해 $D_3$으로 가는 준동형 $\operatorname{KG}(F) \to D_3$은 $6$개뿐이다. 이 $6$개의 상이 모두 아벨군임을 보이고, $f$가 알려 주는 것과 견주어라.
:::

:::solution
[[symmetric-group|대칭군]]에서 곱은 오른쪽 것을 먼저 적용한다. 군이 가르는 것과 가르지 못하는 것의 (1)과 [[group-presentation|생성원과 관계로 정한 군]]의 (3)에 의해, $a$와 $c$를 어떤 군의 두 원소 $\alpha$, $\gamma$로 보내는 준동형이 있는 것은 정확히
$$
\gamma\alpha\gamma^{-1}\alpha = \alpha\gamma\alpha^{-1}\gamma\alpha\gamma^{-1}
$$
일 때이다.

**1.** $\alpha = (1\ 2\ 3)$, $\gamma = (1\ 4\ 2)$라 하자. $\gamma$는 $1$을 $4$로, $4$를 $2$로, $2$를 $1$로 보내므로 $\gamma\alpha\gamma^{-1}$은 $\alpha$의 $1, 2, 3$을 $4, 1, 3$으로 바꾼 $(4\ 1\ 3) = (1\ 3\ 4)$이다. 같은 까닭으로 $\alpha\gamma\alpha^{-1}$은 $\gamma$의 $1, 4, 2$를 $2, 4, 3$으로 바꾼 $(2\ 4\ 3)$이다. 관계의 왼쪽은
$$
(1\ 3\ 4)(1\ 2\ 3) = (1\ 2\ 4)
$$
이고, 오른쪽은 $\alpha\gamma\alpha^{-1}$과 $\gamma\alpha\gamma^{-1}$의 곱이므로
$$
(2\ 4\ 3)(1\ 3\ 4) = (1\ 2\ 4)
$$
이다. 두 값이 같으므로 준동형이 있다. $\alpha$와 $\gamma$가 [[alternating-group|교대군]] $A_4$의 원소이고 $a$, $c$가 $\operatorname{KG}(F)$를 생성하므로 상은 $A_4$에 들어간다.

**2.** 상을 $B$라 하자. $B$는 $\gamma\alpha^{-1} = (1\ 4\ 2)(1\ 3\ 2) = (1\ 3)(2\ 4)$를 갖는다. 이것을 $\alpha$로 켤레를 취하면 $1, 2, 3$이 $2, 3, 1$로 바뀌어 $(2\ 1)(3\ 4) = (1\ 2)(3\ 4)$이다. 교대군의 (6)에 의해 둘의 곱이 $(1\ 4)(2\ 3)$이므로 $B$는 원소가 $4$개인 부분군 $V$를 품는다. $B$는 위수가 $3$인 $\alpha$도 갖는다. [[lagrange-theorem|라그랑주 정리]]에 의해 $|B|$는 $4$의 배수이고 $3$의 배수이므로 $12$의 배수이다. $|A_4| = 12$이므로 $B = A_4$이다.

**3.** $\alpha = (1\ 2\ 3)$, $\gamma = (1\ 2\ 4)$이면 $\gamma\alpha\gamma^{-1} = (2\ 4\ 3)$이고 $\alpha\gamma\alpha^{-1} = (2\ 3\ 4)$이다. 왼쪽은 $(2\ 4\ 3)(1\ 2\ 3) = (1\ 4\ 3)$이고, 오른쪽은 $(2\ 3\ 4)(2\ 4\ 3)$, 곧 항등치환이다. 두 값이 다르므로 그런 준동형은 없다.

**4.** $D_3$의 원소 $g$마다 모든 변의 생성원을 $g$로 보내는 준동형이 있다(상수 색칠에 대응한다. [[quandle-coloring|퀀들 색칠]]의 (1)과 [[group-of-a-link-diagram|다이어그램의 군]]의 (1)). 이런 준동형이 이미 $6$개이므로 이것이 전부이고, 상은 $\langle g \rangle$이므로 아벨군이다. 그러므로 $D_3$만 보아서는 $\operatorname{KG}(F)$가 아벨군인지 알 수 없다. $f$의 상 $A_4$는 아벨군이 아니므로 $\operatorname{KG}(F)$가 아벨군이 아님을 이면체군을 쓰지 않고 알 수 있다.
:::

:::exercise[폭스 색칠이 가르지 못한 두 다이어그램의 군]
코드가 (O1+ O2+)(U1+ U2+)인 다이어그램을 $M$이라 하자. 앞 단원의 연습문제에서 $M$과 $\bigcirc\bigcirc$는 모든 $n$에서 $n$-색칠의 수가 같다는 것을 보았다.

1. $\overline{x}$를 $\xi_M(1_o)$로, $\overline{y}$를 $\xi_M(2_u)$로 보내는 동형사상 $\langle x, y \mid x^2y = yx^2 \rangle \to \operatorname{KG}(M)$이 있음을 보여라.
2. $\operatorname{KG}(M)$, $\operatorname{KG}(\bigcirc\bigcirc)$, 호프 연환의 다이어그램 $H$의 군에서 $D_3$으로 가는 준동형의 수를 각각 구하여라.
3. $M$, $\bigcirc\bigcirc$, $H$ 가운데 어느 둘도 동치가 아니고, $\operatorname{KG}(M)$이 아벨군도 자유군도 아님을 보여라.
:::

:::solution
**1.** $G$를 군이라 하고 $\operatorname{Conj}(G)$-색칠을 구하자. 변 $1_o$, $2_o$의 색은 같다. 그것을 $x$, 변 $2_u$의 색을 $y$라 하면 교차점 1에서 변 $1_u$의 색은 $x^{-1}yx$이고, 교차점 2의 조건은 $y = x^{-1}(x^{-1}yx)x$, 곧 $x^2y = yx^2$이다([[quandle-coloring|퀀들 색칠]]의 (6)). 따라서 색칠은 변 $1_o$와 $2_u$의 색으로 정해지고, 이 두 색은 관계 $x^2y = yx^2$을 지키는 것이면 무엇이든 된다. [[group-of-a-link-diagram|다이어그램의 군]]의 (7)에 의해 동형사상이 있다.

**2.** $D_3$으로 가는 준동형의 수는 $D_3$의 원소의 쌍 $(g, h)$ 가운데 관계를 지키는 것의 개수이다. $D_3$의 원소는 회전 $e$, $r$, $r^2$과 반사 셋이다.

$\bigcirc\bigcirc$에는 관계가 없으므로 $6 \cdot 6 = 36$개이다.

$M$에서는 $g^2h = hg^2$이어야 한다. $g$가 $e$이거나 반사이면 $g^2 = e$이므로 모든 $h$가 되고, 이런 쌍은 $4 \cdot 6 = 24$개이다. $g$가 $r$이나 $r^2$이면 $g^2$은 $r^2$이나 $r$이다. 이것은 세 회전과 교환되고 반사와는 교환되지 않는다. [[dihedral-group|이면체군]]의 (3)에 의해 $r^l(r^ks) = r^{k+l}s$이고 $(r^ks)r^l = r^{k-l}s$인데, 둘이 같으면 $2l \equiv 0 \pmod 3$이고 $l = 1, 2$에서는 그렇지 않기 때문이다. 이런 쌍은 $2 \cdot 3 = 6$개이다. 모두 $30$개이다.

$H$의 코드 (O1+ U2+)(O2+ U1+)에서 첫 성분의 두 변의 색은 같고 둘째 성분의 두 변의 색도 같다. 두 색을 $g$, $h$라 하면 조건은 $h = g^{-1}hg$와 $g = h^{-1}gh$이고 둘 다 $gh = hg$라는 말이다. $gh = hg$인 쌍은 $g = e$일 때 $6$개, $g = r, r^2$일 때 위에서 본 것처럼 $3$개씩, $g$가 반사일 때 $e$와 $g$의 $2$개씩이다. 마지막 것은, 반사 $g$는 $r$, $r^2$과 교환되지 않고, 서로 다른 두 반사 $r^ks$, $r^ls$는 두 곱 $r^{k-l}$, $r^{l-k}$가 달라 교환되지 않기 때문이다. 모두 $6 + 6 + 6 = 18$개이다.

**3.** 세 수 $30$, $36$, $18$이 서로 다르므로 [[group-is-invariant|군은 불변량이다]]의 (2)의 (ii)에 의해 어느 둘도 동치가 아니고, 세 군 가운데 어느 둘도 동형이 아니다.

$M$의 성분은 둘이다. $\operatorname{KG}(M)$이 아벨군이면 [[abelianization-of-link-group|다이어그램의 군의 아벨화]]의 (6)에 의해 $\mathbb{Z}^2$과 동형이고, [[link-group-examples|군이 가르는 것과 가르지 못하는 것]]의 (4)에 의해 $\operatorname{KG}(H)$와 동형이 되어 모순이다.

$\operatorname{KG}(M)$이 집합 $S$ 위의 자유군과 동형이라 하자. $D_3$으로 가는 준동형은 $S$에서 $D_3$으로의 함수와 하나씩 대응하므로, $S$가 유한집합이면 그 수는 $6^{|S|}$이고 $S$가 무한집합이면 무한히 많다. $30$은 $6^j$ 꼴이 아니므로 모순이다.
:::

:::exercise[세잎매듭을 여러 번 이은 다이어그램의 군]
자연수 $m$에 대하여 교차점이 $a_i$, $b_i$, $c_i$($1 \le i \le m$)이고 부호가 모두 $1$이라 하자. $1 \le i \le m$인 $i$마다 통과의 열
$$
\begin{aligned}
W_i = {}&(a_i)_o\ (b_i)_u\ (c_i)_o \\
&(a_i)_u\ (b_i)_o\ (c_i)_u
\end{aligned}
$$
를 두고, $W_1W_2 \cdots W_m$을 차례로 지나고 처음으로 돌아오는 매듭 다이어그램을 $D_{(m)}$이라 하자. $D_{(1)}$은 오른손 세잎매듭의 다이어그램과 동형이다.

1. $m \ge 2$이면 $D_{(m)}$은 $D_{(m-1)}$과 세잎매듭의 다이어그램의 연결합임을 자리를 밝혀 말하여라.
2. $G$가 군일 때 $D_{(m)}$의 $\operatorname{Conj}(G)$-색칠은, $1 \le i \le m$인 모든 $i$에서 $xy_ix = y_ixy_i$인 $(x, y_1, \dots, y_m) \in G^{m+1}$과 하나씩 대응함을 보여라.
3. 준동형 $\operatorname{KG}(D_{(m)}) \to D_3$은 정확히 $3^{m+1} + 3$개임을 보여라.
4. $m \ne m'$이면 $D_{(m)}$과 $D_{(m')}$은 동치가 아니고, 어느 $D_{(m)}$도 자명한 매듭 다이어그램이 아님을 보여라.
:::

:::solution
**1.** $D_{(m-1)}$의 낱말 $W_1 \cdots W_{m-1}$은 $(c_{m-1})_u$로 끝나고, 세잎매듭의 다이어그램을 $W_m$으로 적은 것은 $(c_m)_u$로 끝난다. [[connected-sum-of-diagrams|연결합]]의 정의에 의해 자리 $((c_{m-1})_u, (c_m)_u)$에서 이은 것이 $W_1 \cdots W_{m-1}W_m$, 곧 $D_{(m)}$이다.

**2.** 색칠에서 $(a_i)_o$로 들어오는 변의 색을 $x_i$, $(b_i)_u$에서 나가는 변의 색을 $y_i$라 하자. 위 통과에서는 색이 그대로이다. $a_i$의 조건에서 $(a_i)_u$로 나가는 변과 $(b_i)_o$에서 나가는 변의 색은 $z_i = x_i^{-1}y_ix_i$이다. $b_i$의 조건은 $y_i = z_i^{-1}x_iz_i$, 곧 $z_iy_i = x_iz_i$이다. $z_i$를 넣으면
$$
x_i^{-1}y_ix_iy_i = y_ix_i
$$
이고, 왼쪽에 $x_i$를 곱하면 $y_ix_iy_i = x_iy_ix_i$이다. $c_i$의 조건에서 $(c_i)_u$에서 나가는 변의 색은
$$
\begin{aligned}
y_i^{-1}z_iy_i &= y_i^{-1}x_i^{-1}(y_ix_iy_i) \\
&= y_i^{-1}x_i^{-1}(x_iy_ix_i) \\
&= x_i
\end{aligned}
$$
이다. 이 변은 $i < m$이면 $(a_{i+1})_o$로, $i = m$이면 $(a_1)_o$로 들어가므로 $x_1 = x_2 = \dots = x_m$이고, 처음으로 돌아올 때 새로 생기는 조건은 없다. 이 공통의 색을 $x$라 하면 색칠은 $(x, y_1, \dots, y_m)$으로 정해지고, 조건은 모든 $i$에서 $xy_ix = y_ixy_i$라는 것뿐이다.

**3.** [[group-of-a-link-diagram|다이어그램의 군]]의 (1)에 의해 준동형의 수는 2의 열의 개수이다. $g \in D_3$마다 $ghg = hgh$인 $h \in D_3$의 개수를 구하자. 이 등식이 성립하면 $(gh)g = h(gh)$이므로 $h$는 $g$의 켤레 $(gh)g(gh)^{-1}$이다.

- $g$가 회전이면 [[dihedral-group|이면체군]]의 (3)에 의해 회전의 켤레는 회전이므로 $h$도 회전이다. 회전끼리는 교환되므로 등식은 $g^2h = gh^2$, 곧 $g = h$이다. $h$는 $1$개이다.
- $g$가 반사이면 $h$도 반사이다. $g = r^ks$, $h = r^ls$이면 $ghg = r^{k-l}r^ks = r^{2k-l}s$이고 $hgh = r^{2l-k}s$이다. $2k - l$과 $2l - k$의 차는 $3(k - l)$이고 $r^3 = e$이므로 두 값은 언제나 같다. $h$는 $3$개이다.

회전이 $3$개, 반사가 $3$개이고 $y_1, \dots, y_m$은 따로 고를 수 있으므로 열의 개수는 $3 \cdot 1^m + 3 \cdot 3^m = 3 + 3^{m+1}$이다.

**4.** $m \ne m'$이면 $3^{m+1} + 3 \ne 3^{m'+1} + 3$이므로 [[group-is-invariant|군은 불변량이다]]의 (2)의 (ii)에 의해 동치가 아니다. $\bigcirc$의 군은 다이어그램의 군의 (5)에 의해 $\mathbb{Z}$와 동형이므로 $D_3$으로 가는 준동형은 $6$개이고, $m \ge 1$이면 $3^{m+1} + 3 \ge 12$이다. 따라서 $D_{(m)}$은 자명한 매듭 다이어그램이 아니다.
:::
