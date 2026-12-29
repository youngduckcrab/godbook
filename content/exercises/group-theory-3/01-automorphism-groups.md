---
written_by: Claude
status: reviewed
sources:
  - ref: judson-abstract-algebra
    loc: "11.5절 Additional Exercises: Automorphisms, 연습문제 8 (p.140) — 문제 'ℤ₂₀의 자기동형'과 같은 종류의 계산(출처는 ℤ₈ 의 자기동형을 모두 구하고 Aut(ℤ₈) ≅ U(8) 을 보이게 한다. 이 문제는 ℤ₂₀ 에서 위수와 고정되는 원소를 센다)"
  - ref: judson-abstract-algebra
    loc: "11.5절 Additional Exercises: Automorphisms, 연습문제 6 (p.140) — 문제 'D₄의 정규부분군과 특성부분군'과 관련된 계산(출처는 D₄ 의 자기동형군과 내부자기동형군을 구하게 한다. 이 문제는 자기동형 하나로 특성부분군이 아닌 정규부분군을 가려낸다)"
added: 2026-12-29
---

:::exercise[ℤ₂₀의 자기동형]
$P \in U(20)$에 대하여 $\lambda_P$는 [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (1)의 자기동형, 곧 $\lambda_P(Q) = PQ$이다.

1. $\operatorname{Aut}((\mathbb{Z}_{20}, +))$의 원소를 모두 적고 각각의 위수를 구하여라. 이 군은 순환군인가?
2. $\lambda_{[11]}(Q) = Q$인 $Q \in \mathbb{Z}_{20}$은 모두 몇 개인가?
3. $\varphi([4]) = [8]$인 자기동형 $\varphi$를 모두 구하여라.
:::

:::solution
1. $\gcd(a, 20) = 1$이고 $0 \le a \le 19$인 정수 $a$는 $1, 3, 7, 9, 11, 13, 17, 19$이다. 순환군의 자기동형군의 (1)에 의해 $P$에 $\lambda_P$를 대응시키는 함수 $U(20) \to \operatorname{Aut}((\mathbb{Z}_{20}, +))$는 동형사상이므로, 자기동형은 이 여덟 $a$에 대한 $\lambda_{[a]}$이고 그 위수는 $U(20)$에서 $[a]$의 위수이다. 법 $20$에서
   $$
   \begin{gathered}
   9^2 \equiv 11^2 \equiv 19^2 \equiv 1, \\
   3^2 \equiv 7^2 \equiv 13^2 \equiv 17^2 \equiv 9
   \end{gathered}
   $$
   이다. 따라서 $\lambda_{[1]}$의 위수는 $1$, $\lambda_{[9]}$, $\lambda_{[11]}$, $\lambda_{[19]}$의 위수는 $2$이다. $a$가 $3, 7, 13, 17$이면 $[a]^2 = [9] \ne [1]$이고 $[a]^4 = [9]^2 = [1]$이므로 위수는 $4$이다. 위수가 $8$인 원소가 없으므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 순환군이 아니다.
2. $[11x] = [x]$인 것은 정확히 $20 \mid 10x$일 때, 곧 $x$가 짝수일 때이다. 따라서 $[0], [2], \dots, [18]$의 $10$개이다.
3. $\varphi = \lambda_{[a]}$라 하면 조건은 $4a \equiv 8 \pmod{20}$, 곧 $a \equiv 2 \pmod 5$이다. 1의 여덟 $a$ 가운데 이것을 만족하는 것은 $7$과 $17$이다. 따라서 $\varphi$는 $\lambda_{[7]}$과 $\lambda_{[17]}$의 둘이다.
:::

:::exercise[D₆의 두 부분군에 들어 있는 정규부분군]
[[dihedral-group|이면체군]] $D_6$의 두 부분군 $H = \{e, s\}$와 $M = \{e, r^3, s, r^3s\}$를 생각한다.

1. $H$에 들어 있는 $D_6$의 가장 큰 정규부분군과 $M$에 들어 있는 $D_6$의 가장 큰 정규부분군을 각각 구하여라.
2. $D_6$이 원소가 $6$개인 집합 위의 대칭군의 부분군과 동형임을, 또 $D_6/\{e, r^3\} \cong S_3$임을 보여라.
:::

:::solution
$H$와 $M$은 [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (3)에서 $n = 6$, $k = 0$이고 $m$이 각각 $6$, $3$인 부분군이다.

1. [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)에 의해 $r(r^ls)r^{-1} = r^{l+2}s$이다. $l = 0$과 $l = 3$에 쓰면 $s$의 켤레 $r^2s$와 $r^3s$의 켤레 $r^5s$를 얻고, 이 둘은 $M$에 속하지 않는다. 따라서 $M$에 들어 있는 정규부분군은 반사를 품지 않는다.
   - $H$에 들어 있는 정규부분군은 $H \subseteq M$이므로 반사를 품지 않고, $\{e\}$뿐이다.
   - $M$에 들어 있는 정규부분군은 $\{e, r^3\}$에 들어 있다. 같은 항목의 (4)에 의해 $\{e, r^3\}$은 $D_6$의 중심이고 정규부분군이다. 따라서 가장 큰 것은 $\{e, r^3\}$이다.
2. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $[D_6 : H] = 6$, $[D_6 : M] = 3$이다. [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (2)를 쓴다.
   - $H$에 쓰면 $D_6/\{e\}$는 $S_{D_6/H}$의 부분군과 동형이다. $D_6/H$는 원소가 $6$개인 집합이고 $D_6 \cong D_6/\{e\}$이므로 첫째 주장을 얻는다.
   - $M$에 쓰면 $D_6/\{e, r^3\}$은 $S_{D_6/M}$의 부분군과 동형이다. $D_6/M$은 원소가 $3$개인 집합이므로 [[order-of-symmetric-group|대칭군의 원소의 개수]]의 (3)에 의해 $|S_{D_6/M}| = 3! = 6$이고, $D_6/\{e, r^3\}$의 원소도 $12/2 = 6$개이다. 따라서 그 부분군은 $S_{D_6/M}$ 전체이다. 원소가 $3$개인 집합 위의 대칭군은 [[cycle-type-of-a-permutation|치환의 순환형]]의 (3)에 의해 $S_3$과 동형이므로 $D_6/\{e, r^3\} \cong S_3$이다.
:::

:::exercise[D₄의 정규부분군과 특성부분군]
1. $\varphi(r) = r$이고 $\varphi(s) = rs$인 $\varphi \in \operatorname{Aut}(D_4)$가 정확히 하나 있음을 보여라.
2. $D_4$의 여섯 정규부분군 가운데 특성부분군인 것을 모두 골라라.
:::

:::solution
1. $rs$는 반사이므로 [[dihedral-group|이면체군]]의 (3)–(5)에 의해 $rs \notin \langle r \rangle$이고 $(rs)^2 = e$이다. 또 [[center-and-conjugacy-classes-of-dihedral-group|이면체군의 중심과 켤레류]]의 (1)에 의해 $(rs)r(rs)^{-1} = r^{-1}$이다. $\operatorname{ord}(r) = 4$이고 $|D_4| = 8$이므로 $a = r$, $b = rs$로 [[recognizing-dihedral-group|이면체군의 판정]]의 (3)과 (4)를 쓰면, 모든 정수 $k$에서 $\varphi(r^k) = r^k$, $\varphi(r^ks) = r^{k+1}s$인 동형사상 $\varphi : D_4 \to D_4$가 있다. $\{r, s\}$는 $D_4$를 생성하므로 [[automorphism-group-of-a-group|군의 자기동형군]]의 (6)에 의해 이런 $\varphi$는 하나뿐이다.
2. 여섯 정규부분군은 [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (6)의 목록에 있다.
   - $\{e\}$, $D_4$와 중심 $\{e, r^2\}$는 [[characteristic-subgroup|특성부분군]]의 (4)에 의해 특성부분군이다.
   - $\langle r \rangle$도 특성부분군이다. $D_4$에서 위수가 $4$인 원소는 $r$과 $r^3$뿐이므로, $\psi \in \operatorname{Aut}(D_4)$이면 $\psi(r) \in \{r, r^3\}$이다. 따라서 $\psi(\langle r \rangle) = \langle \psi(r) \rangle \subseteq \langle r \rangle$이고, 특성부분군의 (1)을 쓰면 된다.
   - $\{e, r^2, s, r^2s\}$와 $\{e, r^2, rs, r^3s\}$는 특성부분군이 아니다. 1의 $\varphi$가 $s$를 $rs$로, $rs$를 $r^2s$로 보내는데, $rs$는 앞의 부분군에, $r^2s$는 뒤의 부분군에 속하지 않는다.

   따라서 특성부분군은 $\{e\}$, $\{e, r^2\}$, $\langle r \rangle$, $D_4$의 넷이다.
:::

:::exercise[원소가 홀수 개인 군의 원소가 5개나 17개인 정규부분군]
1. $G$가 유한군이고 $|G|$가 홀수이며, $N$이 $G$의 정규부분군이고 $|N|$이 $5$이거나 $17$이라 하자. $N \subseteq Z(G)$임을 보여라.
2. $|G|$가 홀수라는 가정을 빼면 성립하지 않음을 예로 보여라.
:::

:::solution
1. $N$은 정규부분군이므로 [[centralizer-of-a-subgroup|부분군의 중심화 부분군과 N/C 정리]]의 (3)에 의해 $C_G(N)$은 $G$의 정규부분군이고 $G/C_G(N)$은 $\operatorname{Aut}(N)$의 부분군과 동형이다. $|N|$은 소수이므로 [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (4)의 (i)에 의해 $|\operatorname{Aut}(N)| = |N| - 1$이고, 이 수는 $4 = 2^2$이거나 $16 = 2^4$이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $d = |G/C_G(N)|$은 $2^4$을 나누고, 한편 $|G|$도 나눈다. $|G|$가 홀수이므로 $d$는 홀수이고, $2^4$의 홀수인 양의 약수는 $1$뿐이므로 $d = 1$이다. 따라서 $C_G(N) = G$이다. 곧 $N$의 모든 원소가 $G$의 모든 원소와 교환되고 $N \subseteq Z(G)$이다.
2. $G = D_5$, $N = \langle r \rangle$로 둔다. $|N| = 5$이고 [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (1)에 의해 $N$은 $D_5$의 정규부분군이다. 그러나 $|D_5| = 10$은 짝수이고, $sr \ne rs$이므로 $r \notin Z(D_5)$이다.
:::

:::exercise[내부자기동형 모두와 교환되는 자기동형]
$G$가 군이고 $e$가 그 항등원이며, $c_g(x) = gxg^{-1}$이라 하자.

1. $Z(G) = \{e\}$이고 $\varphi \in \operatorname{Aut}(G)$가 모든 $g \in G$에서 $\varphi c_g = c_g \varphi$를 만족하면 $\varphi = i_G$임을 보여라.
2. $Z(G) = \{e\}$이면 $\operatorname{Aut}(G)$의 중심도 $\{i_G\}$임을 보여라.
3. $Z(G) = \{e\}$라는 가정이 없으면 1이 성립하지 않음을 $G = (\mathbb{Z}_3, +)$로 보여라.
:::

:::solution
1. $g \in G$라 하자. [[automorphism-group-of-a-group|군의 자기동형군]]의 (3)에 의해 $\varphi c_g \varphi^{-1} = c_{\varphi(g)}$이고, 가정에 의해 왼쪽은 $c_g$이다. 따라서 $c_{\varphi(g)} = c_g$이다. 같은 항목의 (2)에 의해 $g$에 $c_g$를 대응시키는 준동형의 핵은 $Z(G) = \{e\}$이므로, 이 준동형은 단사이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)). 그러므로 $\varphi(g) = g$이다. $g$는 임의의 원소이므로 $\varphi = i_G$이다.
2. $\varphi$가 $\operatorname{Aut}(G)$의 중심의 원소이면 $\varphi$는 $\operatorname{Aut}(G)$의 모든 원소와, 특히 모든 $c_g$와 교환된다. 1에 의해 $\varphi = i_G$이다.
3. $\mathbb{Z}_3$은 아벨군이므로 모든 $c_g$가 항등함수이고, 따라서 모든 자기동형이 모든 $c_g$와 교환된다. 그런데 각 $x$에 $-x$를 대응시키는 함수는 군의 자기동형군의 (8)에 의해 자기동형이고, $-[1] = [2] \ne [1]$이므로 항등함수가 아니다.
:::

:::exercise[원소의 개수가 서로소인 두 군의 직곱의 자기동형군]
$G$와 $H$가 유한군이고 $\gcd(|G|, |H|) = 1$이라 하자. $e$, $e'$이 각각 $G$, $H$의 항등원이다.

1. $\operatorname{Aut}(G) \times \operatorname{Aut}(H) \cong \operatorname{Aut}(G \times H)$임을 보여라.
2. $\operatorname{Aut}(S_3 \times \mathbb{Z}_5)$의 원소의 개수를 구하여라.
3. $\gcd(|G|, |H|) = 1$이라는 가정을 빼면 1이 성립하지 않음을 예로 보여라.
:::

:::solution
1. $\varphi \in \operatorname{Aut}(G)$, $\psi \in \operatorname{Aut}(H)$이면, $(g, h)$에 $(\varphi(g), \psi(h))$를 대응시키는 함수 $\varphi \times \psi$는 [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $G \times H$의 자기동형이다. $(\varphi, \psi)$에 $\varphi \times \psi$를 대응시키는 함수 $\Theta$는 $(\varphi \times \psi) \circ (\varphi' \times \psi') = (\varphi \circ \varphi') \times (\psi \circ \psi')$이므로 준동형이고, $\varphi \times \psi$가 항등함수이면 $\varphi$와 $\psi$가 항등함수이므로 단사이다.

   $\Theta$가 전사임을 보인다. $\Phi \in \operatorname{Aut}(G \times H)$라 하고 $A = G \times \{e'\}$, $B = \{e\} \times H$로 두자. $A$는 $G \times H$의 정규부분군이고 $|A| = |G|$, $[G \times H : A] = |H|$는 서로소이다. 따라서 [[characteristic-subgroup|특성부분군]]의 (5)의 (iv)에 의해 $A$는 특성부분군이고, 같은 까닭으로 $B$도 그렇다. 곧 $\Phi(A) = A$이고 $\Phi(B) = B$이다. 그러므로 모든 $g \in G$에서 $\Phi(g, e') = (\varphi(g), e')$인 함수 $\varphi : G \to G$와 모든 $h \in H$에서 $\Phi(e, h) = (e, \psi(h))$인 함수 $\psi : H \to H$가 있다. $\Phi$를 $A$로 제한한 것은 $A$에서 $A$로의 동형사상이므로 $\varphi \in \operatorname{Aut}(G)$이고, 마찬가지로 $\psi \in \operatorname{Aut}(H)$이다. 끝으로
   $$
   \begin{aligned}
   \Phi(g, h) &= \Phi(g, e')\,\Phi(e, h) \\
   &= (\varphi(g), \psi(h))
   \end{aligned}
   $$
   이므로 $\Phi = \Theta(\varphi, \psi)$이다.
2. $|S_3| = 6$과 $5$는 서로소이므로 1에 의해 구하는 수는 $|\operatorname{Aut}(S_3)| \cdot |\operatorname{Aut}(\mathbb{Z}_5)|$이다. [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (4)의 (i)에 의해 $|\operatorname{Aut}(\mathbb{Z}_5)| = 4$이다.

   [[center-of-symmetric-group|대칭군의 중심]]의 (1)에 의해 $Z(S_3) = \{i\}$이므로 [[automorphism-group-of-a-group|군의 자기동형군]]의 (2)에 의해 $\operatorname{Inn}(S_3) \cong S_3$이고 $|\operatorname{Aut}(S_3)| \ge 6$이다. 한편 $(1\ 2\ 3)$과 $(1\ 2)$는 $S_3$을 생성하므로, 자기동형은 이 두 원소에서의 값으로 정해진다(같은 항목의 (6)). [[alternating-group|교대군]]의 (4)와 (7)에 의해 $S_3$에는 위수가 $3$인 원소가 $2$개, 위수가 $2$인 원소가 $3$개뿐이므로 $|\operatorname{Aut}(S_3)| \le 2 \cdot 3 = 6$이다. 따라서 $|\operatorname{Aut}(S_3)| = 6$이고 구하는 수는 $6 \cdot 4 = 24$이다.
3. $G = H = \mathbb{Z}_2$로 둔다. 순환군의 자기동형군의 (2)에 의해 $\operatorname{Aut}(\mathbb{Z}_2)$는 원소가 $\varphi(2) = 1$개이므로 $\operatorname{Aut}(\mathbb{Z}_2) \times \operatorname{Aut}(\mathbb{Z}_2)$의 원소도 하나이다. 여기서 $\varphi$는 오일러 피 함수이다. 그러나 $(a, b)$에 $(b, a)$를 대응시키는 함수는 두 군의 직곱의 (6)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 자기동형이고 항등함수가 아니다. 따라서 $\operatorname{Aut}(\mathbb{Z}_2 \times \mathbb{Z}_2)$의 원소는 둘 이상이다.
:::

:::exercise[ℤ₂ × ℤ₄의 자기동형군]
$A = \mathbb{Z}_2 \times \mathbb{Z}_4$에서 $a = ([1], [0])$, $b = ([0], [1])$로 둔다. $A$는 덧셈 표기로 쓴다.

1. $\varphi \in \operatorname{Aut}(A)$이면 $\varphi(b)$는 위수가 $4$인 네 원소 가운데 하나이고 $\varphi(a)$는 $a$나 $a + 2b$임을 보여라. 거꾸로 이런 값의 여덟 짝마다 자기동형이 정확히 하나 있음을 보여라.
2. $\operatorname{Aut}(A) \cong D_4$임을 보여라. 따라서 아벨군의 자기동형군이 아벨군이 아닐 수 있다.
:::

:::solution
1. $2a = 0$, $4b = 0$이고 $A$의 원소는 $xa + yb$($x \in \{0, 1\}$, $0 \le y \le 3$)로 하나씩 쓰인다. $2(xa + yb) = 2yb$이므로 위수가 $4$인 원소는 $y$가 홀수인 네 원소이고, 그 네 원소 $b'$은 모두 $2b' = 2b$를 만족한다. 위수가 $2$인 원소는 $a$, $2b$, $a + 2b$이다.

   $\varphi \in \operatorname{Aut}(A)$라 하자. 동형사상은 위수를 보존하므로([[group-isomorphism|군의 동형]]의 (3)의 (v)) $\varphi(b)$의 위수는 $4$이고 $\varphi(a)$의 위수는 $2$이다. $\varphi(2b) = 2\varphi(b) = 2b$이고 $\varphi$는 단사이므로 $\varphi(a) \ne 2b$이다. 따라서 $\varphi(a) \in \{a, a + 2b\}$이다.

   거꾸로 $a' \in \{a, a + 2b\}$이고 $b'$의 위수가 $4$라 하자. $\langle b' \rangle$에서 위수가 $2$인 원소는 $2b' = 2b$ 하나이고 $a' \ne 2b$이므로 $\langle a' \rangle \cap \langle b' \rangle = \{0\}$이다. $|\langle a' \rangle| \cdot |\langle b' \rangle| = 8 = |A|$이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $A$는 $\langle a' \rangle$와 $\langle b' \rangle$의 내부 직곱이다. $[x]$에 $xa'$을 대응시키는 $\mathbb{Z}_2 \to \langle a' \rangle$와 $[y]$에 $yb'$을 대응시키는 $\mathbb{Z}_4 \to \langle b' \rangle$는 동형사상이므로, [[external-direct-product|두 군의 직곱]]의 (6)과 내부 직곱의 (2)에 의해 $([x], [y])$에 $xa' + yb'$을 대응시키는 함수는 $A$의 자기동형이다. 이것은 $a$를 $a'$으로, $b$를 $b'$으로 보낸다. $\{a, b\}$가 $A$를 생성하므로 이런 자기동형은 하나뿐이다([[automorphism-group-of-a-group|군의 자기동형군]]의 (6)).
2. 1에 의해 $|\operatorname{Aut}(A)| = 2 \cdot 4 = 8$이고, 다음을 만족하는 $\rho, \sigma \in \operatorname{Aut}(A)$가 있다.
   $$
   \begin{aligned}
   \rho(a) &= a + 2b, & \rho(b) &= a + b, \\
   \sigma(a) &= a, & \sigma(b) &= a + b
   \end{aligned}
   $$
   - $\rho^2(a) = (a + 2b) + 2(a + b) = a$이고 $\rho^2(b) = (a + 2b) + (a + b) = 3b$이다. 따라서 $\rho^2 \ne i_A$이다. $\rho^4(a) = a$, $\rho^4(b) = 9b = b$이므로 $\rho^4 = i_A$이고 $\operatorname{ord}(\rho) = 4$이다.
   - $\sigma^2(b) = a + (a + b) = b$이므로 $\sigma^2 = i_A$이다.
   - $\rho^{-1} = \rho^2\rho$이므로 $\rho^{-1}(a) = \rho^2(a + 2b) = a + 6b = a + 2b$, $\rho^{-1}(b) = \rho^2(a + b) = a + 3b$이다. $\sigma^{-1} = \sigma$이고
     $$
     \begin{aligned}
     &\sigma\rho\sigma(a) = \sigma(a + 2b) \\
     &\ = a + 2(a + b) = a + 2b, \\
     &\sigma\rho\sigma(b) \\
     &\ = \sigma(\rho(a) + \rho(b)) \\
     &\ = \sigma(3b) = a + 3b
     \end{aligned}
     $$
     이므로 $\sigma\rho\sigma^{-1} = \rho^{-1}$이다.
   - $\rho$와 $\rho^3$은 $a$를 $a + 2b$로 보내고, $i_A$와 $\rho^2$는 $b$를 $b$와 $3b$로 보낸다. $\sigma(a) = a$이고 $\sigma(b) = a + b$이므로 $\sigma \notin \langle \rho \rangle$이다.

   그러므로 [[recognizing-dihedral-group|이면체군의 판정]]의 (4)에 의해 $\operatorname{Aut}(A) \cong D_4$이다. $A$는 아벨군이지만 $D_4$는 아벨군이 아니다.
:::
