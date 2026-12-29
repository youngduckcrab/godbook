---
title: 반직곱의 동형 판정
title_en: Isomorphisms of Semidirect Products
aliases: [반직곱이 동형일 조건, 켤레인 상을 갖는 반직곱, isomorphism of semidirect products, conjugate images criterion]
kind: theorem
field: group-theory
msc: ["20E22", "20D45"]
level: undergrad
summary: 두 준동형 α 와 β 가 N 과 H 의 동형사상으로 서로 옮겨지면 두 반직곱은 동형이다. H 가 유한 순환군이면 α 와 β 의 상이 자기동형군에서 켤레이기만 해도 동형이다. N 이 유한 아벨군이고 두 군의 원소의 개수가 서로소이면 거꾸로 동형인 반직곱은 모두 그렇게 옮겨진다. α 가 N 의 원소로 만든 켤레에서 오면 반직곱은 직곱과 동형이다.
requires: [semidirect-product, automorphism-group-of-a-group, group-homomorphism, group-isomorphism, homomorphism-kernel-and-image, cyclic-subgroup, order-of-an-element, automorphism-group-of-cyclic-groups, characteristic-subgroup, external-direct-product, greatest-common-divisor, prime-number, prime-factorization-exists, finite-product, symmetric-group, alternating-group, cycle-permutation, group-of-units-modulo-n, power-in-a-group, subgroup-generated-by-a-subset, group-action-examples, inverse-function, finite-set, euclids-lemma, group]
proof: full
sources:
  - ref: macdonald-modern-algebra
    loc: "Semidirect Products 절의 소절 Internal Semidirect Products (subsec-internal-sdps), Theorem 'Isomorphisms of Semidirect Products' (thm-conjugate-aut), source/main.ptx:9529–9537; 그 앞의 예, source/main.ptx:9497–9527; 부록 Qualifying Exams, January 2023, Section I: Group Theory, Problem 2, source/main.ptx:23700–23748"
    checked: original
    note: "출처의 정리가 (3)이고 출처는 증명을 적지 않는다. 바로 앞의 예는 Sₙ 을 두 부분군으로 나눈 두 반직곱이 준동형은 달라도 동형이라는 것이다. 23700–23748줄의 풀이는 원소가 21개인 군을 나누면서 ℤ₇ 에서 1 을 2 와 4 로 보내는 두 자기동형을 들고, 두 준동형이 켤레라는 것은 보이지 않는다고 적는다. 예시 'ℤ₇과 ℤ₃의 두 반직곱'이 이 두 준동형을 다룬다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/SemidirectProduct.lean:292–308 (congr, congr')"
    checked: original
    note: "출처의 congr 이 (1)의 (n, h)를 (φ(n), ψ(h))로 보내는 동형사상이고, congr' 은 둘째 준동형을 φ 와 ψ 로 옮긴 것으로 정한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$N$, $N'$, $H$, $H'$이 [[group|군]]이고 $\alpha : H \to \operatorname{Aut}(N)$, $\beta : H' \to \operatorname{Aut}(N')$이 [[group-homomorphism|준동형]]이라 하자. 반직곱과 그 원소 $(n, h)$, $\iota_1$, $\iota_2$, $p_2$는 [[semidirect-product|반직곱]]의 것이고, $\operatorname{Aut}$와 $c_g(x) = gxg^{-1}$은 [[automorphism-group-of-a-group|군의 자기동형군]]의 것이다. 항등원은 모두 $e$로 쓴다.

1. (두 동형사상으로 옮기기) $\varphi : N \to N'$과 $\psi : H \to H'$이 [[group-isomorphism|동형사상]]이고 모든 $h \in H$에서
   $$\varphi \circ \alpha(h) \circ \varphi^{-1} = \beta(\psi(h))$$
   이면, 각 $(n, h)$에 $(\varphi(n), \psi(h))$를 대응시키는 함수는 $N \rtimes_\alpha H$에서 $N' \rtimes_\beta H'$으로의 동형사상이다.
2. (특수한 경우) $N$과 $H$를 그대로 둘 때 다음이 성립한다.
   - (i) $\psi \in \operatorname{Aut}(H)$이면 $N \rtimes_{\alpha \circ \psi} H \cong N \rtimes_\alpha H$이다.
   - (ii) $\varphi \in \operatorname{Aut}(N)$이고, $h \in H$에서의 값이 $\varphi \circ \alpha(h) \circ \varphi^{-1}$인 함수를 $\alpha^\varphi$로 쓰면 $\alpha^\varphi : H \to \operatorname{Aut}(N)$은 준동형이고 $N \rtimes_{\alpha^\varphi} H \cong N \rtimes_\alpha H$이다.
3. (유한 순환군) $H$가 유한군인 [[cyclic-subgroup|순환군]]이고 $\alpha, \beta : H \to \operatorname{Aut}(N)$이 준동형이라 하자. 상 $\alpha(H)$와 $\beta(H)$가 $\operatorname{Aut}(N)$에서 켤레인 부분군이면, 곧 $\beta(H) = \varphi\,\alpha(H)\,\varphi^{-1}$인 $\varphi \in \operatorname{Aut}(N)$이 있으면 $N \rtimes_\alpha H \cong N \rtimes_\beta H$이다. 특히 $\alpha(H) = \beta(H)$이면 두 반직곱은 동형이다.
4. (역) $N$과 $N'$이 유한 아벨군이고 $H$와 $H'$이 유한군이며
   $$
   \begin{gathered}
   |N| = |N'|, \quad |H| = |H'|, \\
   \gcd(|N|, |H|) = 1
   \end{gathered}
   $$
   이라 하자. $N \rtimes_\alpha H \cong N' \rtimes_\beta H'$인 것은 정확히 (1)의 가정을 만족하는 동형사상 $\varphi : N \to N'$과 $\psi : H \to H'$이 있을 때이다. 그때 $|\alpha(H)| = |\beta(H')|$이고 $|\operatorname{Ker} \alpha| = |\operatorname{Ker} \beta|$이다.
5. (직곱과 동형인 반직곱) 모든 $h \in H$에서 $\alpha(h) = c_{u(h)}$인 준동형 $u : H \to N$이 있으면, 각 $(n, h)$에 $(n\,u(h), h)$를 대응시키는 함수는 $N \rtimes_\alpha H$에서 직곱 $N \times H$로의 동형사상이다.
:::

:::english
Let $N$, $N'$, $H$, $H'$ be groups and let $\alpha : H \to \operatorname{Aut}(N)$ and $\beta : H' \to \operatorname{Aut}(N')$ be homomorphisms. Semidirect products, $\iota_1$, $\iota_2$, $p_2$ and $c_g(x) = gxg^{-1}$ are as in the corresponding entries. All identities are written $e$.

1. (Transport along two isomorphisms) If $\varphi : N \to N'$ and $\psi : H \to H'$ are isomorphisms with $\varphi \circ \alpha(h) \circ \varphi^{-1} = \beta(\psi(h))$ for all $h \in H$, then $(n, h)$ goes to $(\varphi(n), \psi(h))$ under an isomorphism $N \rtimes_\alpha H \to N' \rtimes_\beta H'$.
2. (Special cases) Keep $N$ and $H$ fixed.
   - (i) If $\psi \in \operatorname{Aut}(H)$, then $N \rtimes_{\alpha \circ \psi} H \cong N \rtimes_\alpha H$.
   - (ii) If $\varphi \in \operatorname{Aut}(N)$ and $\alpha^\varphi$ has the value $\varphi \circ \alpha(h) \circ \varphi^{-1}$ at $h$, then $\alpha^\varphi : H \to \operatorname{Aut}(N)$ is a homomorphism and $N \rtimes_{\alpha^\varphi} H \cong N \rtimes_\alpha H$.
3. (Finite cyclic groups) Let $H$ be a finite cyclic group and let $\alpha, \beta : H \to \operatorname{Aut}(N)$ be homomorphisms. If the images $\alpha(H)$ and $\beta(H)$ are conjugate subgroups of $\operatorname{Aut}(N)$, that is, $\beta(H) = \varphi\,\alpha(H)\,\varphi^{-1}$ for some $\varphi \in \operatorname{Aut}(N)$, then $N \rtimes_\alpha H \cong N \rtimes_\beta H$. In particular this holds if $\alpha(H) = \beta(H)$.
4. (Converse) Let $N$ and $N'$ be finite abelian groups and $H$ and $H'$ finite groups with $|N| = |N'|$, $|H| = |H'|$ and $\gcd(|N|, |H|) = 1$. Then $N \rtimes_\alpha H \cong N' \rtimes_\beta H'$ if and only if there are isomorphisms $\varphi : N \to N'$ and $\psi : H \to H'$ satisfying the hypothesis of (1). In that case $|\alpha(H)| = |\beta(H')|$ and $|\operatorname{Ker} \alpha| = |\operatorname{Ker} \beta|$.
5. (Semidirect products isomorphic to the direct product) If there is a homomorphism $u : H \to N$ with $\alpha(h) = c_{u(h)}$ for all $h \in H$, then $(n, h)$ goes to $(n\,u(h), h)$ under an isomorphism from $N \rtimes_\alpha H$ to the direct product $N \times H$.
:::

## 직관

반직곱은 $N$, $H$와 준동형 $\alpha$로 만듭니다. $N$과 $H$의 원소에 이름을 다시 붙이면 $\alpha$를 적은 표도 달라지지만 군은 달라지지 않습니다. (1)은 이 말을 식으로 쓴 것입니다. $N$의 이름을 $\varphi$로, $H$의 이름을 $\psi$로 바꾸면 "$h$가 $N$을 $\alpha(h)$로 움직인다"는 "$\psi(h)$가 $N'$을 $\varphi \circ \alpha(h) \circ \varphi^{-1}$으로 움직인다"가 됩니다.

작은 군을 분류할 때는 $\operatorname{Aut}(N)$ 안의 준동형을 모두 적은 뒤 같은 군을 주는 것을 묶어야 합니다. $H$가 유한 순환군이면 (3)에 의해 준동형을 하나하나 볼 필요가 없고 상만 보면 됩니다. 상이 같은 두 준동형은 $H$의 생성원을 바꾸어 서로 옮길 수 있기 때문입니다. 생성원 $h$를 $h^{r'}$으로 바꿀 때 $r'$은 두 조건을 함께 만족해야 합니다. $\alpha$의 상에서 원하는 원소가 나와야 하고, $h^{r'}$이 여전히 $H$를 생성해야 합니다. 증명의 대부분은 이 $r'$을 찾는 데 쓰입니다. 여기에 $H$가 유한하다는 가정이 쓰입니다.

(4)는 묶이지 않은 것이 정말 다른 군인지를 가려 줍니다. $|N|$과 $|H|$가 서로소이면 $N$은 원소의 개수만으로 알아볼 수 있는 부분군이라서 동형사상이 $N$을 $N'$으로 옮길 수밖에 없습니다. 이 가정이 없으면 (5)처럼 자명하지 않은 $\alpha$가 직곱과 동형인 군을 줄 수 있습니다.

## 증명

:::idea
(1)은 직접 계산이고 (2)는 그 특수한 경우이다. (3)은 (2)로 상이 같은 경우로 줄인 뒤, $\beta = \alpha \circ \psi$인 $\psi \in \operatorname{Aut}(H)$를 만든다. (4)에서는 동형사상이 $N \times \{e\}$를 $N' \times \{e\}$로 옮긴다는 것을 먼저 보이고 두 성분에서 $\varphi$와 $\psi$를 읽는다.
:::

:::hint
(3)에서 $H = \langle h \rangle$, $n = |H|$, $m = |\alpha(H)|$이고 $\beta(h) = \alpha(h)^r$이면, $r' \equiv r \pmod m$이고 $\gcd(r', n) = 1$인 정수 $r'$을 찾으면 됩니다.
:::

:::hint
$r' = r + mt$ 꼴에서 $t$를, $n$의 소인수 가운데 $m$도 $r$도 나누지 않는 것의 곱으로 두어 보십시오.
:::

:::hint
(4)에서는 [[characteristic-subgroup|특성부분군]]의 (5)의 (iv)를 두 반직곱에 쓰십시오.
:::

:::proof
**(1)** 문제의 함수를 $\Phi$라 하자. 가정에 의해 $\varphi \circ \alpha(h) = \beta(\psi(h)) \circ \varphi$이므로
$$
\begin{aligned}
&\Phi\bigl((n, h)(n_1, h_1)\bigr) \\
&= \bigl(\varphi(n)\,\varphi(\alpha(h)(n_1)),\ \psi(hh_1)\bigr) \\
&= \bigl(\varphi(n)\,\beta(\psi(h))(\varphi(n_1)), \\
&\qquad\quad \psi(h)\psi(h_1)\bigr) \\
&= \Phi(n, h)\,\Phi(n_1, h_1)
\end{aligned}
$$
이다. $\varphi$와 $\psi$가 전단사이므로 $\Phi$도 전단사이다.

**(2)** *(i).* $\alpha \circ \psi$는 준동형이다. $\varphi$를 항등함수로 두면 $(\alpha \circ \psi)(h) = \alpha(\psi(h))$이므로 (1)의 가정이 $\alpha \circ \psi$와 $\alpha$에 대해 성립한다.

*(ii).* 군 $\operatorname{Aut}(N)$에서 $\varphi$로 만든 켤레는 동형사상이므로([[group-action-examples|군의 작용의 예]]의 (4)의 (iii)) $\alpha^\varphi$는 두 준동형의 합성이다. $\psi$를 항등함수로 두고 (1)을 $\alpha$와 $\alpha^\varphi$에 쓰면 $N \rtimes_\alpha H \cong N \rtimes_{\alpha^\varphi} H$이다.

**(3)** $\alpha^\varphi(H) = \varphi\,\alpha(H)\,\varphi^{-1} = \beta(H)$이고 (2)의 (ii)에 의해 $N \rtimes_\alpha H \cong N \rtimes_{\alpha^\varphi} H$이므로, $\alpha$를 $\alpha^\varphi$로 바꾸어 $\alpha(H) = \beta(H)$라고 해도 된다.

$h$가 $H$의 생성원이고 $n = |H|$라 하자. $x = \alpha(h)$, $y = \beta(h)$로 두면 준동형의 핵과 상의 (7)에 의해 $\alpha(H) = \langle x \rangle = \langle y \rangle$이다. $x^n = \alpha(h^n)$은 항등원이므로 $x$의 위수는 유한하다. $m = \operatorname{ord}(x)$라 하면 $m \mid n$이다([[order-of-an-element|원소의 위수]]의 (2)). $y \in \langle x \rangle$이고 $x \in \langle y \rangle$이므로 $y = x^r$, $x = y^k$인 정수 $r$, $k$가 있다. $r$에 $m$의 배수를 더해도 $x^r$은 그대로이므로 $r \ge 1$이라 해도 된다. $x^{rk - 1}$은 항등원이므로 $m \mid rk - 1$이고, 따라서 $\gcd(r, m) = 1$이다.

*$r'$ 찾기.* $n$을 나누는 소수 가운데 $m$도 $r$도 나누지 않는 것 전체의 곱을 $t$라 하자. $n$의 소인수는 유한개이고, 그런 소수가 없으면 $t = 1$로 둔다. $r' = r + mt$라 하고 $q$가 $n$을 나누는 소수라 하자. $q \nmid r'$임을 보인다.

- $q \mid m$이면 $\gcd(r, m) = 1$이므로 $q \nmid r$이다. $q \mid mt$이므로 $q \nmid r'$이다.
- $q \nmid m$이고 $q \mid r$이면, $t$는 $r$을 나누지 않는 소수들의 곱이거나 $1$이므로 [[euclids-lemma|유클리드 보조정리]]에 의해 $q \nmid t$이고 $q \nmid mt$이다. 따라서 $q \nmid r'$이다.
- $q \nmid m$이고 $q \nmid r$이면 $q \mid t$이다. $q \mid mt$이고 $q \nmid r$이므로 $q \nmid r'$이다.

$r'$과 $n$을 함께 나누는 소수가 없으므로 $\gcd(r', n) = 1$이다. [[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (2)에 의해, 각 $z \in H$에 $z^{r'}$을 대응시키는 함수 $\psi$는 $\operatorname{Aut}(H)$의 원소이다. $x^m$은 항등원이므로
$$
\begin{aligned}
\alpha(\psi(h)) &= x^{r'} = x^r (x^m)^t \\
&= x^r = y = \beta(h)
\end{aligned}
$$
이다. $\alpha \circ \psi$와 $\beta$는 생성원 $h$에서 같은 준동형이므로 같다([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (7)). (2)의 (i)에 의해 $N \rtimes_\beta H \cong N \rtimes_\alpha H$이다.

**(4)** 그런 $\varphi$와 $\psi$가 있으면 (1)에 의해 동형이다. 거꾸로 $\Theta : N \rtimes_\alpha H \to N' \rtimes_\beta H'$이 동형사상이라 하자. $G = N \rtimes_\alpha H$, $G' = N' \rtimes_\beta H'$, $N_1 = N \times \{e\}$, $N_1' = N' \times \{e\}$로 쓴다.

*$\Theta(N_1) = N_1'$이다.* $N_1'$은 $G'$의 정규부분군이고 $|N_1'| = |N'| = |N|$, $[G' : N_1'] = |H'| = |H|$이다. $\gcd(|N|, |H|) = 1$이므로 특성부분군의 (5)의 (iv)에 의해 원소가 $|N|$개인 $G'$의 부분군은 $N_1'$뿐이다. $\Theta(N_1)$은 원소가 $|N|$개인 $G'$의 부분군이다.

*$\varphi$와 $\psi$.* 따라서 모든 $n \in N$에서 $\Theta(n, e) = (\varphi(n), e)$인 함수 $\varphi : N \to N'$이 있고, $\varphi$는 동형사상이다. $\psi = p_2 \circ \Theta \circ \iota_2 : H \to H'$은 준동형이다. 여기서 $p_2$는 $G'$의 것이다. $\psi(h) = e$이면 $\Theta(e, h) \in N_1' = \Theta(N_1)$이므로 $(e, h) \in N_1$이고 $h = e$이다. 따라서 $\psi$는 단사이고, $|H| = |H'|$이므로 전단사이다.

*가정의 확인.* $h \in H$이면 $\Theta(e, h) = (v, \psi(h)) = \iota_1(v)\iota_2(\psi(h))$인 $v \in N'$이 있다. 반직곱의 (3)에 의해 $n \in N$에서
$$
\begin{aligned}
&\iota_1\bigl(\varphi(\alpha(h)(n))\bigr) \\
&= \Theta\bigl(\iota_2(h)\iota_1(n)\iota_2(h)^{-1}\bigr) \\
&= \iota_1(v)\,\iota_1\bigl(\beta(\psi(h))(\varphi(n))\bigr)\,\iota_1(v)^{-1}
\end{aligned}
$$
이다. $N'$은 아벨군이므로 오른쪽은 $\iota_1\bigl(\beta(\psi(h))(\varphi(n))\bigr)$이다. $\iota_1$은 단사이므로 $\varphi \circ \alpha(h) = \beta(\psi(h)) \circ \varphi$이다.

*개수.* $\beta(H') = \beta(\psi(H)) = \varphi\,\alpha(H)\,\varphi^{-1}$이고, $\varphi$로 옮기는 것은 $\operatorname{Aut}(N)$에서 $\operatorname{Aut}(N')$으로의 동형사상이므로(군의 자기동형군의 (5)) $|\alpha(H)| = |\beta(H')|$이다. $h \in \operatorname{Ker} \alpha$인 것은 정확히 $\psi(h) \in \operatorname{Ker} \beta$일 때이므로 두 핵의 원소의 개수도 같다.

**(5)** 문제의 함수를 $\Phi$라 하자. $\alpha(h)(n_1) = u(h)n_1u(h)^{-1}$이므로
$$
\begin{aligned}
&\Phi\bigl((n, h)(n_1, h_1)\bigr) \\
&= \bigl(n\,u(h)n_1u(h)^{-1}\,u(hh_1),\ hh_1\bigr) \\
&= \bigl(n\,u(h) \cdot n_1u(h_1),\ hh_1\bigr)
\end{aligned}
$$
이고, 이것은 직곱에서의 $\Phi(n, h)\,\Phi(n_1, h_1)$이다. 각 $(n, h)$에 $(n\,u(h)^{-1}, h)$를 대응시키는 함수가 $\Phi$의 역함수이므로 $\Phi$는 전단사이다.
:::

## 예시와 반례

:::example[ℤ₇과 ℤ₃의 두 반직곱]
$N = \mathbb{Z}_7$, $H = \mathbb{Z}_3$이라 하고 $\alpha([1])$은 $x$를 $2x$로, $\beta([1])$은 $x$를 $4x$로 보내는 함수로 둡니다. $2^3 = 8$과 $4^3 = 64$는 법 $7$로 $1$과 합동이므로 둘 다 준동형을 정합니다. $\alpha$의 상은 $x$를 $x$, $2x$, $4x$로 보내는 세 함수이고 $\beta$의 상도 같습니다. (3)에 의해 두 반직곱은 동형입니다. 실제로 $4 \equiv 2^2 \pmod 7$이므로 $\psi(x) = 2x$로 두면 $\beta = \alpha \circ \psi$입니다.
:::

:::example[ℤ₅와 ℤ₄의 세 반직곱]
$\operatorname{Aut}(\mathbb{Z}_5) \cong U(5)$는 원소가 $4$개인 순환군입니다. 준동형 $\mathbb{Z}_4 \to \operatorname{Aut}(\mathbb{Z}_5)$는 $[1]$의 값인 "$x$를 $rx$로"의 $r = 1, 2, 3, 4$로 정해지고, 상의 원소의 개수는 차례로 $1$, $4$, $4$, $2$입니다. $r = 2$와 $r = 3$은 상이 같으므로 (3)에 의해 동형인 군을 줍니다. $\gcd(5, 4) = 1$이고 상의 원소의 개수 $1$, $2$, $4$가 서로 다르므로, (4)에 의해 $r = 1$, $r = 4$, $r = 2$에서 나온 세 군은 어느 둘도 동형이 아닙니다.
:::

:::counterexample[직곱과 동형이지만 α가 자명하지 않은 반직곱]
$N = S_3$, $H = \mathbb{Z}_2$라 하고 $\alpha([1]) = c_{(1\ 2)}$로 둡니다. $c_{(1\ 2)}$는 $(1\ 3)$을 $(2\ 3)$으로 보내므로 $\alpha$는 자명하지 않습니다. $u([0]) = i$, $u([1]) = (1\ 2)$로 정한 $u : \mathbb{Z}_2 \to S_3$은 준동형이고 $\alpha(h) = c_{u(h)}$이므로, (5)에 의해 $S_3 \rtimes_\alpha \mathbb{Z}_2 \cong S_3 \times \mathbb{Z}_2$입니다. 여기서는 (4)의 $\varphi$와 $\psi$가 없습니다. $\alpha$와 자명한 준동형은 상의 원소의 개수가 $2$와 $1$로 다르기 때문입니다. $S_3$은 아벨군이 아니고 $\gcd(6, 2) = 2$이므로 (4)의 가정이 성립하지 않는 경우입니다.
:::

## 확인 질문

:::check[원소가 $3$개인 군 $N$과 원소가 $4$개인 순환군 $H$로 만드는 반직곱은 동형을 같은 것으로 보면 몇 가지인가?]
두 가지입니다. $\operatorname{Aut}(N)$은 원소가 $2$개이므로 준동형 $H \to \operatorname{Aut}(N)$의 상은 원소가 $1$개이거나 $2$개이고, 상이 같은 두 준동형은 (3)에 의해 동형인 군을 줍니다. $\gcd(3, 4) = 1$이므로 (4)에 의해 두 경우는 서로 동형이 아닙니다.
:::

:::check[(3)의 증명에서 $m = 1$이면 무엇이 남는가?]
$\alpha$와 $\beta$가 모두 자명한 준동형인 경우입니다. 처음부터 $\alpha = \beta$이므로 증명할 것이 없습니다. 증명의 식에서도 $x$와 $y$가 항등함수여서 $\gcd(r', n) = 1$인 $r'$이면 무엇이든 됩니다.
:::
