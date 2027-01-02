---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[1차 호몰로지와 오일러 지표로 나머지 채우기]
$M$이 공집합이 아닌 연결이고 방향 가능한 $4$차원 닫힌 다양체이며 $H_1(M; \mathbb{Z}) \cong \mathbb{Z} \oplus \mathbb{Z}_6$, $\chi(M) = 2$라 하자.

1. 모든 $p$에서 $H_p(M; \mathbb{Z})$와 $H^p(M; \mathbb{Z})$를 구하여라.
2. 모든 $p$에서 $H_p(M; \mathbb{Z}_2)$의 차원을 구하고, 부호를 붙인 합이 $\chi(M)$과 같은지 확인하여라.
:::

:::solution
1. [[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (5)의 (i)에 의해 $H_p(M; \mathbb{Z})$는 유한생성이고 $p < 0$이거나 $p > 4$이면 영가군이다. 자유 계수를 $b_p$라 하자. $M$은 경로연결이므로 $H_0(M; \mathbb{Z}) \cong \mathbb{Z}$이다.

   [[poincare-duality-for-topological-manifolds|닫힌 다양체의 푸앵카레 쌍대성]]의 (4)에서 $n = 4$로 두면 $b_4 = b_0 = 1$, $b_3 = b_1 = 1$이다. [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (7)에서 체를 $\mathbb{Q}$로 두면 $H_p(M; \mathbb{Q})$의 차원은 $b_p$이므로
   $$
   \begin{aligned}
   \chi(M) &= 1 - 1 + b_2 - 1 + 1 \\
   &= b_2
   \end{aligned}
   $$
   이고 $b_2 = 2$이다. 꼬임 부분은 차수의 합이 $3$인 것끼리 동형이므로 $H_3$과 $H_0$, $H_2$와 $H_1$이 짝이다. $H_3$에는 꼬임이 없고 $H_2$의 꼬임 부분은 $\mathbb{Z}_6$이다. $H_4$의 꼬임 부분은 $H_{-1}$의 것과 동형이므로 영가군이다. 유한생성 아벨군은 자유 부분과 꼬임 부분의 직합이므로([[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]])
   $$
   \begin{aligned}
   H_0 &\cong \mathbb{Z}, & H_1 &\cong \mathbb{Z} \oplus \mathbb{Z}_6, \\
   H_2 &\cong \mathbb{Z}^2 \oplus \mathbb{Z}_6, & H_3 &\cong \mathbb{Z}, \\
   H_4 &\cong \mathbb{Z}
   \end{aligned}
   $$
   이다. 쌍대성의 (1)에 의해 $H^p(M; \mathbb{Z}) \cong H_{4-p}(M; \mathbb{Z})$이므로
   $$
   \begin{aligned}
   H^0 &\cong \mathbb{Z}, & H^1 &\cong \mathbb{Z}, \\
   H^2 &\cong \mathbb{Z}^2 \oplus \mathbb{Z}_6, & H^3 &\cong \mathbb{Z} \oplus \mathbb{Z}_6, \\
   H^4 &\cong \mathbb{Z}
   \end{aligned}
   $$
   이다.

2. 보편 계수 정리의 (7)의 기호로 $F = \mathbb{Z}_2$일 때 $u_1 = u_2 = 1$이고 나머지 $u_p$는 $0$이다. 차원 $b_p + u_p + u_{p-1}$은 $p = 0, 1, 2, 3, 4$에서
   $$
   1,\quad 2,\quad 4,\quad 2,\quad 1
   $$
   이다. 부호를 붙여 더하면 $1 - 2 + 4 - 2 + 1 = 2$로 $\chi(M)$과 같다. 이 차원들은 $p$와 $4 - p$에서 같고, 이것은 쌍대성의 (2)와 맞는다.
:::

:::exercise[곱다양체의 방향]
$M$과 $N$이 공집합이 아닌 연결인 닫힌 다양체이고 차원이 $m$, $n$이라 하자.

1. $M \times N$이 방향 가능한 것은 정확히 $M$과 $N$이 모두 방향 가능할 때임을 보여라.
2. $\mathbb{R}\mathrm{P}^m \times \mathbb{R}\mathrm{P}^n$은 언제 방향 가능한가?
:::

:::solution
1. [[topological-manifold|위상다양체]]의 (3)에 의해 $M \times N$은 $m + n$차원 위상다양체이고, 콤팩트 공간의 곱이므로 닫힌 다양체이며, 경로연결인 두 공간의 곱이므로 연결이다.

   두 인자의 정수 계수 호몰로지는 모두 유한생성이고 $H_p(M; \mathbb{Z})$는 $p > m$에서, $H_q(N; \mathbb{Z})$는 $q > n$에서 영가군이다([[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (5)의 (i)). [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (5)로 $H_{m+n}(M \times N; \mathbb{Z})$를 구하자. 텐서곱 가운데 차수의 합이 $m + n$이고 영가군이 아닐 수 있는 것은 $(p, q) = (m, n)$뿐이다. $\operatorname{Tor}_1$ 가운데 차수의 합이 $m + n - 1$이고 영가군이 아닐 수 있는 것은 $(m - 1, n)$과 $(m, n - 1)$이다. 그런데 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 (6)의 (i)과 (ii)에 의해 $H_m(M; \mathbb{Z})$와 $H_n(N; \mathbb{Z})$는 $\mathbb{Z}$와 동형이거나 영가군이므로 평탄하고, 이 둘의 $\operatorname{Tor}_1$은 영가군이다. 따라서
   $$
   \begin{aligned}
   &H_{m+n}(M \times N; \mathbb{Z}) \\
   &\quad \cong H_m(M; \mathbb{Z}) \otimes_{\mathbb{Z}} H_n(N; \mathbb{Z})
   \end{aligned}
   $$
   이다.

   $M$과 $N$이 모두 방향 가능하면 오른쪽은 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z} \cong \mathbb{Z}$이고, 하나라도 방향 가능하지 않으면 영가군이다. 그 항목의 (6)의 (iii)을 $M \times N$에 쓰면 결론이 나온다.

2. 위상다양체의 방향과 기본류의 (7)에 의해 $\mathbb{R}\mathrm{P}^m$이 방향 가능한 것은 정확히 $m$이 홀수일 때이다. 1에 의해 $\mathbb{R}\mathrm{P}^m \times \mathbb{R}\mathrm{P}^n$이 방향 가능한 것은 정확히 $m$과 $n$이 모두 홀수일 때이다. 특히 $\mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2$는 방향 가능하지 않다. 방향 가능하지 않은 두 다양체를 곱해도 방향이 생기지 않는다.
:::

:::exercise[ℂP¹ × ℂP¹ 과 ℂP² 사이의 차수]
$S = \mathbb{C}\mathrm{P}^1 \times \mathbb{C}\mathrm{P}^1$이라 하고 $S$와 $\mathbb{C}\mathrm{P}^2$에 방향을 하나씩 주자.

1. 연속함수 $f : S \to \mathbb{C}\mathrm{P}^2$의 차수는 모두 짝수임을 보여라.
2. $v = (a_0b_0,\ a_0b_1 + a_1b_0,\ a_1b_1)$일 때
   $$
   F([a_0, a_1], [b_0, b_1]) = [v/\lVert v \rVert]
   $$
   로 정한 $F : S \to \mathbb{C}\mathrm{P}^2$가 잘 정해지고 연속이며 차수가 $2$이거나 $-2$임을 보여라.
3. 연속함수 $g : \mathbb{C}\mathrm{P}^2 \to S$의 차수는 모두 $0$임을 보여라.
:::

:::solution
계수는 $\mathbb{Z}$이다. $x$가 $H^2(\mathbb{C}\mathrm{P}^2; \mathbb{Z})$의, $a$가 $H^2(\mathbb{C}\mathrm{P}^1; \mathbb{Z})$의 기저를 이루는 원소이고 $s = \operatorname{pr}_1^*a$, $t = \operatorname{pr}_2^*a$라 하자. $\mathbb{C}\mathrm{P}^1$은 $\mathbb{S}^2$와 위상동형이므로([[cohomology-ring-of-complex-projective-space|복소사영공간의 코호몰로지 환]]의 (5)) [[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 (2)에 의해 $s, t$는 $H^2(S; \mathbb{Z})$의, $s \smile t$는 $H^4(S; \mathbb{Z})$의 기저를 이루고 $s \smile s = t \smile t = 0$이며 $t \smile s = s \smile t$이다. $S$는 경로연결이고 $H_4(S; \mathbb{Z}) \cong \mathbb{Z}$인 닫힌 다양체이므로 방향 가능하다. 복소사영공간의 코호몰로지 환의 (2)에 의해 $x^2$은 $H^4(\mathbb{C}\mathrm{P}^2; \mathbb{Z})$의 기저를 이룬다. [[poincare-duality-for-topological-manifolds|닫힌 다양체의 푸앵카레 쌍대성]]의 (3)의 (ii)에 의해 $\varepsilon = \langle s \smile t, [S] \rangle$와 $\varepsilon' = \langle x^2, [\mathbb{C}\mathrm{P}^2] \rangle$은 $1$이거나 $-1$이다.

1. $f^*x = \alpha s + \beta t$인 정수 $\alpha$, $\beta$가 있고
   $$
   \begin{aligned}
   f^*(x^2) &= (\alpha s + \beta t)^2 \\
   &= 2\alpha\beta\, s \smile t
   \end{aligned}
   $$
   이다. $f_*[S] = (\deg f)[\mathbb{C}\mathrm{P}^2]$이므로
   $$
   \begin{aligned}
   \varepsilon' \deg f &= \langle x^2, f_*[S] \rangle \\
   &= \langle f^*(x^2), [S] \rangle = 2\alpha\beta\varepsilon
   \end{aligned}
   $$
   이다. 따라서 $\deg f = \pm 2\alpha\beta$는 짝수이다.

2. **잘 정해진다.** $v$의 세 성분은 다항식의 곱 $(a_0 + a_1T)(b_0 + b_1T)$의 계수이다. $\mathbb{C}$가 체이므로 $\mathbb{C}[T]$는 정역이고([[degree-of-a-polynomial|다항식의 차수]]의 (6)), $(a_0, a_1) \ne 0$, $(b_0, b_1) \ne 0$이면 $v \ne 0$이다. $(a_0, a_1)$에 절댓값 $1$인 $\lambda$를, $(b_0, b_1)$에 절댓값 $1$인 $\mu$를 곱하면 $v$에는 $\lambda\mu$가 곱해지고 $[v/\lVert v \rVert]$는 그대로이다.

   **연속이다.** $(a, b)$를 $[v/\lVert v \rVert]$로 보내는 $\mathbb{S}^3 \times \mathbb{S}^3 \to \mathbb{C}\mathrm{P}^2$는 연속이고 $F \circ (\pi_1 \times \pi_1)$과 같다. $\pi_1 \times \pi_1 : \mathbb{S}^3 \times \mathbb{S}^3 \to S$는 콤팩트 공간에서 하우스도르프 공간으로 가는 연속인 전사이므로 닫힌 사상이다([[continuous-image-of-compact|콤팩트 집합의 연속상]]의 (2)). $B$가 $\mathbb{C}\mathrm{P}^2$의 닫힌집합이면 $F^{-1}(B)$는 닫힌집합 $(F \circ (\pi_1 \times \pi_1))^{-1}(B)$의 $\pi_1 \times \pi_1$에 의한 상이므로 닫힌집합이다. 따라서 $F$는 연속이다.

   **차수.** $F^*x = \alpha s + \beta t$라 하고 $k([b]) = ([1, 0], [b])$라 하자. $\operatorname{pr}_1 \circ k$는 상수함수이고 $\operatorname{pr}_2 \circ k$는 항등함수이므로 $k^*F^*x = \beta a$이다. 한편 $F(k([b_0, b_1])) = [b_0, b_1, 0]$이므로 $F \circ k$는 포함함수 $j : \mathbb{C}\mathrm{P}^1 \to \mathbb{C}\mathrm{P}^2$이고, $j^*x$는 복소사영공간의 코호몰로지 환의 (2)에 의해 $H^2(\mathbb{C}\mathrm{P}^1; \mathbb{Z})$의 기저를 이룬다. 그러므로 $\beta = \pm 1$이고 $j^*x = \beta a$이다. $F$는 두 인자를 맞바꾸어도 값이 같으므로 $F([a], [1, 0]) = j([a])$이고, 같은 계산으로 $\alpha a = j^*x = \beta a$이다. 따라서 $\alpha = \beta$이고 $\alpha\beta = 1$이며, 1의 식에서 $\deg F = \pm 2$이다.

3. $g^*s = cx$인 정수 $c$가 있다. $0 = g^*(s \smile s) = c^2x^2$이고 $x^2$이 $\mathbb{Z}$와 동형인 가군의 기저를 이루므로 $c = 0$이다. 그러면 $g^*(s \smile t) = g^*s \smile g^*t = 0$이고
   $$
   \begin{aligned}
   &\varepsilon \deg g \\
   &= \langle s \smile t, g_*[\mathbb{C}\mathrm{P}^2] \rangle \\
   &= \langle g^*(s \smile t), [\mathbb{C}\mathrm{P}^2] \rangle = 0
   \end{aligned}
   $$
   이므로 $\deg g = 0$이다.
:::

:::exercise[방향이 없으면 생기는 꼬임]
$M$이 공집합이 아닌 연결인 $n$차원 닫힌 다양체이고 방향 가능하지 않다고 하자. $G = H_{n-1}(M; \mathbb{Z})$라 하자.

1. 모든 자연수 $m$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\{y \in G : my = 0\} \\
   &\quad \cong \{r \in \mathbb{Z}_m : 2r = 0\}
   \end{aligned}
   $$
2. $G_{\mathrm{tor}} \cong \mathbb{Z}_2$임을 보여라.
3. 공집합이 아닌 연결인 $1$차원 닫힌 다양체는 방향 가능함을 보여라.
4. $H^n(M; \mathbb{Z}) \cong \mathbb{Z}_2$임을 보여라.
:::

:::solution
1. [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 (6)의 (ii)에 의해 $H_n(M; \mathbb{Z})$는 영가군이고 $H_n(M; \mathbb{Z}_m) \cong \{r \in \mathbb{Z}_m : 2r = 0\}$이다. $C(M; \mathbb{Z}) \otimes_{\mathbb{Z}} \mathbb{Z}_m$은 $\mathbb{Z}_m$ 계수의 특이 사슬 복합체이므로, [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (2)의 (iv)에서 첫째 항 $H_n(M; \mathbb{Z}) \otimes_{\mathbb{Z}} \mathbb{Z}_m$이 영가군이라
   $$
   H_n(M; \mathbb{Z}_m) \cong \operatorname{Tor}_1^{\mathbb{Z}}(G, \mathbb{Z}_m)
   $$
   이다. [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (2)와 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (2)에 의해 오른쪽은 $\{y \in G : my = 0\}$과 동형이다.

2. $G$는 유한생성이므로([[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (5)의 (i)) $G_{\mathrm{tor}}$는 유한군이다([[fundamental-theorem-of-finitely-generated-abelian-groups|유한생성 아벨군의 기본정리]]). 그 원소의 수를 $e$라 하고 $m = 2e$로 두자. 모든 $y \in G_{\mathrm{tor}}$에서 $2ey = 0$이므로 1의 왼쪽은 $G_{\mathrm{tor}}$ 전체이다. $\mathbb{Z}_{2e}$에서 $2r = 0$인 $r$은 $[0]$과 $[e]$ 둘이고 오른쪽은 $\mathbb{Z}_2$와 동형이다.

3. $n = 1$이고 $M$이 방향 가능하지 않다고 하자. $M$은 경로연결이므로 $G = H_0(M; \mathbb{Z}) \cong \mathbb{Z}$이고 $G_{\mathrm{tor}}$는 영가군이다. 이것은 2에 어긋난다.

4. 콤팩트 다양체는 유한 복합체의 수축이다의 (3)의 (ii)에 의해 유한 CW 복합체 $X$와 연속함수 $i : M \to X$, $r : X \to M$으로서 $r \circ i$가 항등함수인 것이 있다. $i$는 $M$에서 $i(M)$으로의 위상동형사상이고, $i \circ r$은 $X$에서 $i(M)$으로의 수축사상이다. 따라서 [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (3)과 (5)를 $M$에 쓸 수 있다. $H_n(M; \mathbb{Z})$가 영가군이므로 그 자유 계수는 $0$이고
   $$
   H^n(M; \mathbb{Z}) \cong G_{\mathrm{tor}} \cong \mathbb{Z}_2
   $$
   이다.
:::

:::exercise[0차 체흐 코호몰로지와 여집합]
$n \ge 1$이고 $K$가 $\mathbb{R}^n$의 콤팩트 집합이라 하자. $K$에서 $\mathbb{Z}$로 가는 [[locally-constant-function|국소 상수인 함수]] 전체의 가군을 $\Lambda(K)$라 하자. 체흐 코호몰로지는 $X = \mathbb{R}^n$에서의 것이다.

1. $\check{H}^0(K; \mathbb{Z}) \cong \Lambda(K)$임을 보여라.
2. $K$가 공집합이 아닌 연결집합인 것은 정확히 $\tilde{H}_{n-1}(\mathbb{R}^n - K; \mathbb{Z}) \cong \mathbb{Z}$일 때임을 보여라.
:::

:::solution
1. $K$를 품는 열린집합 $U$에서 $H^0(U; \mathbb{Z})$의 원소는 $U$의 경로 성분마다 상수인 함수 $a : U \to \mathbb{Z}$이다([[singular-cohomology|특이 코호몰로지]]의 (4)). $U$는 국소 경로연결 공간이므로 $U$의 경로 성분은 $\mathbb{R}^n$의 열린집합이고, 따라서 $a$는 국소 상수이며 $a|_K \in \Lambda(K)$이다. 더 작은 열린집합으로 제한해도 $K$에서의 값은 그대로이므로 $[U, a]$를 $a|_K$로 보내는 준동형 $\check{H}^0(K; \mathbb{Z}) \to \Lambda(K)$가 잘 정해진다.

   **단사.** $a|_K = 0$이라 하자. $U$의 경로 성분 가운데 $K$와 만나는 것 전체의 합집합을 $W$라 하면 $W$는 열린집합이고 $K \subseteq W \subseteq U$이다. $a$는 이 성분마다 상수이고 $K$의 점에서 $0$이므로 $a|_W = 0$이다. [[cech-cohomology-of-a-compact-subset|콤팩트 부분집합의 체흐 코호몰로지]]의 (1)의 (i)에 의해 $[U, a] = 0$이다.

   **전사.** $g \in \Lambda(K)$라 하자. $K = \emptyset$이면 $g$는 $[\emptyset, 0]$의 상이다. $K \ne \emptyset$이라 하자. $g$는 $\mathbb{Z}$에 이산위상을 줄 때 연속이므로 $g(K)$는 콤팩트인 이산공간이고, 따라서 유한집합 $\{c_1, \dots, c_k\}$이다. $K_i = g^{-1}(\{c_i\})$는 $K$의 닫힌집합이므로 콤팩트이고, 공집합이 아니며 서로 겹치지 않는다. $i \ne j$이면 연속함수 $\operatorname{dist}(x, K_j)$는 $K_i$에서 양수이고([[distance-to-a-set|점과 집합 사이의 거리]]의 (3), (5)) 최솟값을 갖는다. 이 유한 개의 최솟값과 $1$보다 크지 않은 $\varepsilon > 0$을 잡고
   $$
   \begin{aligned}
   U_i = \{&x \in \mathbb{R}^n : \\
   &\operatorname{dist}(x, K_i) < \varepsilon/2\}
   \end{aligned}
   $$
   라 하자. $U_i$는 $K_i$를 품는 열린집합이다. $i \ne j$이고 $x \in U_i \cap U_j$이면 $\lVert x - y \rVert < \varepsilon/2$인 $y \in K_i$와 $\lVert x - z \rVert < \varepsilon/2$인 $z \in K_j$가 있어 $\lVert y - z \rVert < \varepsilon$인데, 이것은 $\varepsilon$의 선택에 어긋난다. 그러므로 $U_i$들은 서로 겹치지 않는다. $U = U_1 \cup \cdots \cup U_k$에서 $U_i$마다 값이 $c_i$인 함수를 $a$라 하면 $a$는 국소 상수이고 $U$의 경로 성분마다 상수이다. $a|_K = g$이므로 $[U, a]$가 $g$로 간다.

2. [[alexander-duality|알렉산더 쌍대성]]의 (1)에서 $p = 0$으로 두면 1에 의해
   $$
   \tilde{H}_{n-1}(\mathbb{R}^n - K; \mathbb{Z}) \cong \Lambda(K)
   $$
   이다. 그러므로 $K$가 공집합이 아닌 연결집합인 것이 정확히 $\Lambda(K) \cong \mathbb{Z}$일 때임을 보이면 된다.

   $K$가 공집합이 아닌 연결집합이면 국소 상수인 함수는 상수이므로(국소 상수인 함수의 (3)) $\Lambda(K) \cong \mathbb{Z}$이다.

   $K = \emptyset$이면 $\Lambda(K)$는 영가군이다. $K$가 공집합이 아니고 연결이 아니면 (4)에 의해 국소 상수이고 상수가 아닌 $g : K \to \{0, 1\}$이 있다. $g$와 $1 - g$는 $\Lambda(K)$의 $0$이 아닌 원소이고, 정수 $k$, $l$에 대하여 $kg + l(1 - g) = 0$이면 $g = 1$인 점과 $g = 0$인 점에서 $k = 0$, $l = 0$이다. 곧 두 원소는 일차독립이다. $\mathbb{Z}$의 두 정수 $s$, $t$에는 늘 $ts - st = 0$이라는 관계가 있고, $s = t = 0$이면 $1 \cdot s + 1 \cdot t = 0$이므로 $\mathbb{Z}$에는 일차독립인 두 원소가 없다. 따라서 $\Lambda(K)$는 $\mathbb{Z}$와 동형이 아니다.
:::

:::exercise[4차원 공간 속의 실사영평면]
$\mathbb{R}\mathrm{P}^2$의 점을 $(x, y, z) \in \mathbb{S}^2$의 류 $[x, y, z]$로 쓰고 $\mathbb{C}^2$을 $\mathbb{R}^4$로 본다.

1. $w = x + iy$일 때 $e([x, y, z]) = (w^2, zw)$로 정한 $e : \mathbb{R}\mathrm{P}^2 \to \mathbb{C}^2$은 잘 정해지고, 상 $K = e(\mathbb{R}\mathrm{P}^2)$으로의 위상동형사상을 줌을 보여라.
2. 모든 $q$에서 $\tilde{H}_q(\mathbb{R}^4 - K; \mathbb{Z})$와 $\tilde{H}_q(\mathbb{R}^4 - K; \mathbb{Z}_2)$를 구하여라.
3. 두 답이 보편 계수 정리와 맞는지 확인하여라.
:::

:::solution
1. $(x, y, z)$를 $(-x, -y, -z)$로 바꾸면 $w$와 $z$의 부호가 함께 바뀌므로 $w^2$과 $zw$는 그대로이다. 따라서 $e$는 잘 정해지고, $\mathbb{S}^2$에서의 식이 연속이므로 몫공간에서도 연속이다.

   $e([x, y, z]) = e([x', y', z'])$이고 $w' = x' + iy'$이라 하자. $w^2 = w'^2$이므로 $w' = w$이거나 $w' = -w$이다. 둘째 점의 대표를 $(-x', -y', -z')$으로 바꾸어도 되므로 $w' = w$라 하자. $w \ne 0$이면 $zw = z'w$에서 $z = z'$이다. $w = 0$이면 $z^2 = z'^2 = 1$이므로 $z' = \pm z$이고 $(0, 0, z)$와 $(0, 0, z')$의 류는 같다. 어느 경우에나 두 점은 같으므로 $e$는 단사이다.

   $\mathbb{R}\mathrm{P}^2$는 콤팩트이고 $\mathbb{C}^2$은 하우스도르프 공간이므로 $e$는 $K$로의 위상동형사상을 준다([[continuous-image-of-compact|콤팩트 집합의 연속상]]의 (3)의 (ii)).

2. $K$는 콤팩트이고 $2$차원 위상다양체이므로 [[alexander-duality|알렉산더 쌍대성]]의 (3)에서 $n = 4$로 두면
   $$
   \begin{aligned}
   &\tilde{H}_q(\mathbb{R}^4 - K; R) \\
   &\quad \cong H^{3-q}(\mathbb{R}\mathrm{P}^2; R)
   \end{aligned}
   $$
   이다. $H_p(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 $p = 0, 1$에서 $\mathbb{Z}$, $\mathbb{Z}_2$이고 나머지는 영가군이므로([[homology-of-projective-spaces|사영공간의 호몰로지]]의 (3)) [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (5)에 의해 $H^p(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 $p = 0, 2$에서 $\mathbb{Z}$, $\mathbb{Z}_2$이고 나머지는 영가군이다. [[cohomology-ring-of-real-projective-space|실사영공간의 법 2 코호몰로지 환]]의 (1)에 의해 $H^p(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$는 $p = 0, 1, 2$에서 $\mathbb{Z}_2$와 동형이고 나머지는 영가군이다. 따라서 다음과 같다.

   | $q$ | $\mathbb{Z}$ 계수 | $\mathbb{Z}_2$ 계수 |
   |---|---|---|
   | $0$ | 영가군 | 영가군 |
   | $1$ | $\mathbb{Z}_2$ | $\mathbb{Z}_2$ |
   | $2$ | 영가군 | $\mathbb{Z}_2$ |
   | $3$ | $\mathbb{Z}$ | $\mathbb{Z}_2$ |

   다른 $q$에서는 모두 영가군이다. 특히 $\mathbb{R}^4 - K$는 경로연결이다.

3. $\tilde{H}_0$이 영가군이고 여집합이 공집합이 아니므로 $H_0(\mathbb{R}^4 - K; \mathbb{Z}) \cong \mathbb{Z}$이다. $H_q = H_q(\mathbb{R}^4 - K; \mathbb{Z})$로 쓰면 [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (2)의 (iv)에서 $H_q(\mathbb{R}^4 - K; \mathbb{Z}_2)$의 차원은 $H_q \otimes_{\mathbb{Z}} \mathbb{Z}_2$와 $\operatorname{Tor}_1^{\mathbb{Z}}(H_{q-1}, \mathbb{Z}_2)$의 차원의 합이다.
   - $q = 1$: $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $1$, $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}, \mathbb{Z}_2)$에서 $0$이다.
   - $q = 2$: $H_2$에서 $0$, $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_2)$에서 $1$이다.
   - $q = 3$: $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_2$에서 $1$, $H_2$에서 $0$이다.
   - $q = 4$: $H_4$에서 $0$, $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}, \mathbb{Z}_2)$에서 $0$이다.

   표의 오른쪽 열과 같다.
:::

:::exercise[호프 불변량과 닫힌 다양체]
$n \ge 2$이고 $f : \mathbb{S}^{2n-1} \to \mathbb{S}^n$이 연속이며, $C_f$는 [[hopf-invariant|호프 불변량]]의 공간이라 하자.

1. $C_f$가 어떤 닫힌 다양체 $M$과 호모토피 동치이면 $M$은 $2n$차원이고 방향 가능함을 보여라.
2. 1의 경우에 $H(f)$는 $1$이거나 $-1$임을 보여라.
3. $n$이 홀수이면 어떤 $f$에서도 $C_f$가 닫힌 다양체와 호모토피 동치가 아님을 보여라. $n$이 짝수일 때 그런 $f$를 하나 들고, $n = 2$일 때 $C_f$가 닫힌 다양체와 호모토피 동치인 $f$의 $H(f)$를 위의 결과와 견주어라.
:::

:::solution
호프 불변량의 (1)과 $C_f$의 세포의 차원이 $0, n, 2n$인 것에서 $H_q(C_f; \mathbb{Z})$는 $q = 0, n, 2n$에서 $\mathbb{Z}$와 동형이고 나머지는 영가군이다. [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (7)에 의해 $H_q(C_f; \mathbb{Z}_2)$는 같은 세 차수에서 $1$차원이고 나머지는 영가군이다.

1. $M$의 차원을 $m$이라 하자. 호모토피 동치인 공간의 호몰로지는 동형이다. $H_0(M; \mathbb{Z}) \cong \mathbb{Z}$이므로 $M$은 공집합이 아니고 연결이다. [[compact-manifold-is-a-retract-of-a-finite-complex|콤팩트 다양체는 유한 복합체의 수축이다]]의 (5)의 (i)에 의해 $q > m$이면 $H_q(M; \mathbb{Z}_2)$는 영가군이고, [[poincare-duality-for-topological-manifolds|닫힌 다양체의 푸앵카레 쌍대성]]의 (2)에 의해 $H_m(M; \mathbb{Z}_2)$의 차원은 $H_0(M; \mathbb{Z}_2)$의 차원 $1$과 같다. 그러므로 $m$은 $H_q(C_f; \mathbb{Z}_2)$가 영가군이 아닌 가장 큰 $q$, 곧 $2n$이다. $H_{2n}(M; \mathbb{Z}) \cong \mathbb{Z}$이므로 [[orientation-of-a-topological-manifold|위상다양체의 방향과 기본류]]의 (6)의 (iii)에 의해 $M$은 방향 가능하다.

2. $g : M \to C_f$가 호모토피 동치사상이라 하고 $M$에 방향을 주자. $a = g^*\alpha_f$와 $g^*\beta_f$는 $H^n(M; \mathbb{Z}) \cong \mathbb{Z}$와 $H^{2n}(M; \mathbb{Z}) \cong \mathbb{Z}$의 기저를 이루고
   $$
   \begin{aligned}
   a \smile a &= g^*(\alpha_f \smile \alpha_f) \\
   &= H(f)\,g^*\beta_f
   \end{aligned}
   $$
   이다. $H^n(M; \mathbb{Z})$에는 꼬임이 없으므로 쌍대성의 (3)의 (i)에서 $p = n$과 기저 $a$를 잡으면, 성분이 하나인 행렬의 행렬식
   $$
   \begin{aligned}
   &\langle a \smile a, [M] \rangle \\
   &\quad = H(f)\,\langle g^*\beta_f, [M] \rangle
   \end{aligned}
   $$
   은 $1$이거나 $-1$이다. $H(f)$는 $1$이나 $-1$을 나누는 정수이므로 $H(f) = \pm 1$이다.

3. $n$이 홀수이면 호프 불변량의 (2)에 의해 모든 $f$에서 $H(f) = 0$이므로 2에 의해 $C_f$는 닫힌 다양체와 호모토피 동치가 아니다.

   $n$이 짝수이면 상수함수 $f$는 $H(f) = 0$이므로((2)) 그런 예이다. 호프 불변량의 (5)에 의해 $H(f) = 2$인 $f$도 있고, 이것도 그런 예이다.

   $n = 2$이고 $f$가 호프 사상 $\eta$이면 $C_\eta$는 $\mathbb{C}\mathrm{P}^2$와 위상동형이다. $\eta = \theta \circ \pi_1$인 위상동형사상 $\theta : \mathbb{C}\mathrm{P}^1 \to \mathbb{S}^2$가 있으므로([[cohomology-ring-of-complex-projective-space|복소사영공간의 코호몰로지 환]]의 (5)) $\theta^{-1} : \mathbb{S}^2 \to \mathbb{C}\mathrm{P}^1 \subseteq \mathbb{C}\mathrm{P}^2$라 하자. $\mathbb{C}\mathrm{P}^2$의 $4$-세포의 특성 사상 $\Phi_4$는 $\mathbb{S}^3$에서 $\pi_1 = \theta^{-1} \circ \eta$이고 열린 공을 $\mathbb{C}\mathrm{P}^1$의 여집합으로 전단사로 보낸다([[homology-of-projective-spaces|사영공간의 호몰로지]]의 (4)). 그러므로 [[finite-cw-complex|유한 CW 복합체]]의 (4)의 (ii)에 의해 두 사상은 위상동형사상 $C_\eta \to \mathbb{C}\mathrm{P}^2$를 준다. $\mathbb{C}\mathrm{P}^2$는 닫힌 다양체이므로(복소사영공간의 코호몰로지 환의 (1)) 2에 의해 $H(\eta) = \pm 1$이어야 하고, 이것은 호프 불변량의 (4)와 맞는다.
:::
