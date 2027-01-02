---
written_by: Claude
status: reviewed
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Vector fields, 4-vectorfields.tex:139–144 — 문제 '멀어지는 점들에서 값 정하기'와 비슷한 꼴(그 연습문제는 유한 개의 점에서 벡터장의 값을 정한다. 여기서는 무한 개의 점에서 함수의 값을 정하고 그것이 늘 되는 조건을 묻는다)"
added: 2027-01-02
---

:::exercise[반직선을 따라 붙인 두 직선]
$g : (0, \infty) \to (0, \infty)$가 매끄러운 미분동형이라 하자. 서로소인 두 직선 $\{1\} \times \mathbb{R}$와 $\{2\} \times \mathbb{R}$에서, 모든 $t > 0$에 대하여 $(1, t)$와 $(2, g(t))$를 같은 점으로 본 집합을 $M_g$라 하자. $(i, t)$가 주는 $M_g$의 점을 $[i, t]$로 쓰고, $U_i = \{[i, t] : t \in \mathbb{R}\}$, $x_i([i, t]) = t$로 둔다.

1. $(U_1, x_1)$과 $(U_2, x_2)$가 [[manifold-from-charts|차트로 다양체 만들기]]의 조건 (가), (나), (다)를 만족함을 보여라. ($\mathbb{R}^1$과 $\mathbb{R}$를 같은 것으로 본다.)
2. 그 항목의 (1)의 위상이 하우스도르프인 것은 정확히 $g$가 순감소일 때임을 보여라.
3. $g(t) = 1/t$일 때 $M_g$가 원의 열린 부분집합 $O = \{z \in \mathbb{S}^1 : z_1 > 0 \text{ 또는 } z_2 > 0\}$과 미분동형임을 보여라.
:::

:::solution
**1.** $[1, t] = [1, t']$이면 $t = t'$이고 $[2, t] = [2, t']$이면 $t = t'$이므로($g$는 단사이다) $x_1$, $x_2$는 잘 정해진 단사이다.

- (가) $x_i(U_i) = \mathbb{R}$은 열린집합이고 $U_1 \cup U_2 = M_g$이다.
- (나) $U_1 \cap U_2 = \{[1, t] : t > 0\} = \{[2, s] : s > 0\}$이므로($g$는 전사이다) $x_1(U_1 \cap U_2) = x_2(U_1 \cap U_2) = (0, \infty)$이다.
- (다) $x_2 \circ x_1^{-1} = g$와 $x_1 \circ x_2^{-1} = g^{-1}$은 매끄럽고, $x_i \circ x_i^{-1}$은 항등사상이다.

**2.** $g^{-1} \circ g$를 미분하면 $g'$은 $0$이 되지 않는다. $g'$은 연속이므로 [[intermediate-value-theorem|중간값 정리]]에 의해 부호가 일정하고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $g$는 순증가이거나 순감소이다. 차트로 다양체 만들기의 (1)에 의해 $x_1$, $x_2$는 위상동형사상이고 $U_1$, $U_2$는 열린집합이다.

*순증가일 때.* $p = [1, 0]$과 $q = [2, 0]$은 서로 다르다. $O_p$, $O_q$가 각각 $p$, $q$를 품는 열린집합이면 $(-\delta, \delta) \subseteq x_1(O_p \cap U_1)$이고 $(-\delta, \delta) \subseteq x_2(O_q \cap U_2)$인 $\delta > 0$이 있다. $t$를 $\delta$와 $g^{-1}(\delta)$보다 작은 양수로 잡으면 $0 < g(t) < \delta$이므로, $[1, t] = [2, g(t)]$는 $O_p \cap O_q$의 점이다. 따라서 하우스도르프가 아니다.

*순감소일 때.* $p \ne q$라 하자. 둘이 $U_1$에 함께 들거나 $U_2$에 함께 들면, $U_i$는 $\mathbb{R}$과 위상동형인 열린집합이므로 두 점을 가르는 열린집합이 있다. 그렇지 않으면 이름을 바꾸어 $p = [1, a]$, $q = [2, b]$, $a \le 0$, $b \le 0$이다.
$$
\begin{aligned}
O_p &= \{[1, t] : t < 1\}, \\
O_q &= \{[2, s] : s < g(1)\}
\end{aligned}
$$
은 $p$와 $q$를 품는 열린집합이다. 공통인 점이 있으면 그 점은 $[1, t] = [2, g(t)]$, $0 < t < 1$, $g(t) < g(1)$의 꼴인데, $g$가 순감소이므로 $t < 1$이면 $g(t) > g(1)$이어서 모순이다. 따라서 하우스도르프이다.

**3.** $g(t) = 1/t$는 순감소이므로 2와 차트로 다양체 만들기의 (2)에 의해 $M_g$는 $1$차원 다양체이다. $F : M_g \to O$를
$$
\begin{aligned}
F([1, t]) &= \frac{(1, t)}{\sqrt{1 + t^2}}, \\
F([2, s]) &= \frac{(s, 1)}{\sqrt{1 + s^2}}
\end{aligned}
$$
로 정한다. $t > 0$이고 $s = 1/t$이면 둘째 식의 분자와 분모에 $t$를 곱해 첫째 식을 얻으므로 잘 정해진다.

$O_1 = \{z \in \mathbb{S}^1 : z_1 > 0\}$, $O_2 = \{z \in \mathbb{S}^1 : z_2 > 0\}$은 $O$의 열린집합이고 $F(U_i) \subseteq O_i$이다. $z \in O_1$이면 $z_2/z_1 = t$인 $t$는 하나이고 $z_1^2(1 + t^2) = 1$, $z_1 > 0$이므로 $z = F([1, t])$이다. 곧 $F|_{U_1} : U_1 \to O_1$은 전단사이고 그 역은 $z$를 $[1, z_2/z_1]$로 보낸다. 같은 계산으로 $F|_{U_2} : U_2 \to O_2$도 전단사이고 그 역은 $z$를 $[2, z_1/z_2]$로 보낸다.

[[abstract-smooth-manifold|매끄러운 다양체]]의 (6)의 (iii)에 의해 $O_1$에서는 $z$의 첫째 좌표를 지우는 $h_1^{1}$이, $O_2$에서는 둘째 좌표를 지우는 $h_2^{1}$이 차트이다. 이 차트로 쓰면 $F|_{U_1}$은 $t$를 $t/\sqrt{1 + t^2}$로, 그 역은 $(-1, 1)$의 $u$를 $u/\sqrt{1 - u^2}$로 보내고, $F|_{U_2}$와 그 역도 같은 식이다. 모두 매끄러우므로 $F$는 국소 미분동형이다.

$F$의 상은 $O_1 \cup O_2 = O$이다. $F(p) = F(q)$이고 $p \in U_1$, $q \in U_2$라 하자. 이 값은 $O_1 \cap O_2$의 점이므로 $p = [1, t]$에서 $t > 0$이고 $p \in U_2$이다. $F|_{U_2}$가 단사이므로 $p = q$이다. 두 점이 같은 $U_i$에 들 때는 $F|_{U_i}$가 단사이다. 따라서 $F$는 전단사인 국소 미분동형이고, [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (i)에 의해 미분동형이다.
:::

:::exercise[가역행렬이 부분공간을 옮기는 사상]
$1 \le k \le n - 1$이고 $A$가 $n \times n$ 가역 실행렬이라 하자. $W \in \operatorname{Gr}(k, n)$을 $AW = \{Aw : w \in W\}$로 보내는 사상을 $\Phi_A$라 하자.

1. $I$, $J$가 원소가 $k$개인 $\{1, \dots, n\}$의 부분집합이고 $W \in U_I$, $x_I(W) = \operatorname{vec} T$라 하자.
   $$
   \begin{aligned}
   P &= A_{J,I} + A_{J,I^c}T, \\
   R &= A_{J^c,I} + A_{J^c,I^c}T
   \end{aligned}
   $$
   로 둔다. $AW \in U_J$인 것은 정확히 $\det P \ne 0$일 때이고, 이때 $x_J(AW) = \operatorname{vec}(RP^{-1})$임을 보여라.
2. $\Phi_A$가 $\operatorname{Gr}(k, n)$에서 자신으로 가는 미분동형임을 보여라.
3. $A$가 $\mathbb{R}^2$의 각 $\pi/3$ 회전의 행렬이면 $\Phi_A$가 $\mathbb{R}\mathrm{P}^1$에 원소가 셋인 군의 작용을 주고, 몫 다양체가 $\mathbb{S}^1$과 미분동형임을 보여라.
:::

:::solution
**1.** $W$의 기저 행렬 $B$로 $B_I = I_k$, $B_{I^c} = T$인 것이 있다(아무 기저 행렬 $B'$에 $(B'_I)^{-1}$을 오른쪽에서 곱한다). $A$가 가역이므로 $AB$의 열은 $AW$의 기저이다. 행렬의 곱을 번호가 $I$인 것과 $I^c$인 것으로 나누어 더하면
$$
\begin{aligned}
(AB)_J &= A_{J,I}B_I + A_{J,I^c}B_{I^c} = P, \\
(AB)_{J^c} &= A_{J^c,I}B_I + A_{J^c,I^c}B_{I^c} = R
\end{aligned}
$$
이다. [[real-projective-space-and-grassmannian|실사영공간과 그라스만 다양체]]의 $U_J$와 $x_J$의 정의가 바로 결론이다.

**2.** $W_0 \in \operatorname{Gr}(k, n)$이라 하자. 그 항목의 (1)에 의해 $W_0 \in U_I$, $AW_0 \in U_J$인 $I$, $J$가 있다. $\det P \ne 0$인 $\operatorname{vec} T$ 전체 $D$는 다항식이 $0$이 아닌 곳이므로 $\mathbb{R}^{k(n-k)}$의 열린집합이고, $O = x_I^{-1}(D)$는 $W_0$를 품는 열린집합이다. [[abstract-smooth-manifold|매끄러운 다양체]]의 (1)의 (i)에 의해 $(O, x_I|_O)$는 차트이고, 1에 의해 $\Phi_A(O) \subseteq U_J$이며 차트로 쓴 사상은 $\operatorname{vec} T$를 $\operatorname{vec}(RP^{-1})$로 보낸다. [[adjugate-formula|수반행렬과 역행렬의 공식]]의 (2)에 의해 $P^{-1}$의 성분은 $P$의 성분의 다항식을 $\det P$로 나눈 것이므로 이 사상은 매끄럽다. 따라서 $\Phi_A$는 매끄럽다. $\Phi_A \circ \Phi_{A^{-1}}$과 $\Phi_{A^{-1}} \circ \Phi_A$는 항등사상이고 $\Phi_{A^{-1}}$도 매끄러우므로 $\Phi_A$는 미분동형이다.

**3.** $\mathbb{R}\mathrm{P}^1 = \operatorname{Gr}(1, 2)$이고, $p(t) = [(\cos t, \sin t)]$로 두면 $p : \mathbb{R} \to \mathbb{R}\mathrm{P}^1$은 전사이다. $p(t) = p(t')$인 것은 정확히 $t - t' \in \pi\mathbb{Z}$일 때이다. $\Phi_A(p(t)) = p(t + \pi/3)$이므로 $\Phi_A^3$은 항등사상이고, $t + \pi/3 - t$와 $t + 2\pi/3 - t$는 $\pi\mathbb{Z}$의 원소가 아니므로 $\Phi_A$와 $\Phi_A^2$은 고정점이 없다. 따라서 $\Gamma = \{1, \Phi_A, \Phi_A^2\}$은 원소가 셋인 군이고, [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (4)와 (1)에 의해 몫다양체 $\Gamma \backslash \mathbb{R}\mathrm{P}^1$이 있다. 표준 몫사상을 $q$라 하자.

*$p$는 국소 미분동형이다.* $\cos t \ne 0$인 곳에서 차트 $v_2/v_1$로 쓴 $p$는 $\sin t/\cos t$이고 도함수는 $1/(\cos t)^2$이다. $\sin t \ne 0$인 곳에서 차트 $v_1/v_2$로 쓴 $p$는 $\cos t/\sin t$이고 도함수는 $-1/(\sin t)^2$이다. 둘 다 $0$이 아니므로 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)에 의해 $p$는 국소 미분동형이다.

*$e(s) = (\cos s, \sin s)$로 정한 $e : \mathbb{R} \to \mathbb{S}^1$도 국소 미분동형이다.* 어느 점에서나 $\cos s$와 $\sin s$ 가운데 하나는 $0$이 아니다. $\sin s \ne 0$이면 둘째 좌표를 지우는 차트로 쓴 $e$의 도함수가 $-\sin s \ne 0$이고, $\cos s \ne 0$이면 첫째 좌표를 지우는 차트로 쓴 $e$의 도함수가 $\cos s \ne 0$이다.

이제 $F(q(p(t))) = e(6t)$로 $F : \Gamma \backslash \mathbb{R}\mathrm{P}^1 \to \mathbb{S}^1$을 정한다. $q(p(t)) = q(p(t'))$인 것은 정확히 $t - t' \in \pi\mathbb{Z} \cup (\pi/3 + \pi\mathbb{Z}) \cup (2\pi/3 + \pi\mathbb{Z}) = (\pi/3)\mathbb{Z}$일 때이고, 이것은 $6t - 6t' \in 2\pi\mathbb{Z}$, 곧 $e(6t) = e(6t')$인 것과 같다. 따라서 $F$는 잘 정해지고 단사이다. $e$가 전사이므로 $F$도 전사이다.

$q \circ p$는 국소 미분동형의 합성이므로 국소 미분동형이고 전사이다. 그래서 몫의 모든 점 근방에서 $F$는 $q \circ p$를 좁힌 미분동형의 역, $6$을 곱하는 사상, $e$의 합성이며, $F$는 국소 미분동형이다. 전단사이므로 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (i)에 의해 $F$는 미분동형이다.
:::

:::exercise[두 배씩 늘리는 작용의 몫]
$n$이 자연수이고 $M = \mathbb{R}^n - \{0\}$이라 하자. 군 $\mathbb{Z}$가 $k \cdot p = 2^kp$로 $M$에 작용한다.

1. 이 작용이 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 조건 (가)를 만족함을 보여라.
2. 조건 (나)도 성립하고, 몫다양체 $\mathbb{Z} \backslash M$이 $\mathbb{S}^{n-1} \times \mathbb{S}^1$과 미분동형임을 보여라.
3. 같은 식으로 $\mathbb{Z}$가 $\mathbb{R}^n$ 전체에 작용하게 하면 궤도공간은 하우스도르프가 아님을 보여라.
:::

:::solution
**1.** $p \in M$마다
$$
\begin{aligned}
O = \Bigl\{&p' \in M : \\
&\frac{\lVert p \rVert}{\sqrt{2}} < \lVert p' \rVert < \sqrt{2}\,\lVert p \rVert\Bigr\}
\end{aligned}
$$
은 $p$를 품는 열린집합이다. $k \ge 1$이고 $p' \in O$이면 $\lVert 2^kp' \rVert > 2^k\lVert p \rVert/\sqrt{2} \ge \sqrt{2}\,\lVert p \rVert$이므로 $2^kp' \notin O$이다. $k \le -1$이고 $p', 2^kp' \in O$이면 $p'' = 2^kp'$에 대하여 $2^{-k}p'' = p' \in O$, $-k \ge 1$이어서 방금 보인 것과 어긋난다. 따라서 $k \ne 0$이면 $k \cdot O \cap O = \emptyset$이다. $p$를 $2^kp$로 보내는 사상은 매끄러우므로 (가)가 성립한다.

**2.** $\ell(r) = \ln r/\ln 2$로 두고([[natural-logarithm|자연로그]]) $\varepsilon(s) = (\cos 2\pi s, \sin 2\pi s)$로 둔다.
$$
G(p) = \Bigl(\frac{p}{\lVert p \rVert},\ \varepsilon(\ell(\lVert p \rVert))\Bigr)
$$
로 $G : M \to \mathbb{S}^{n-1} \times \mathbb{S}^1$을 정한다.

*$G$는 전사인 국소 미분동형이다.* $G$는 $p$를 $(p/\lVert p \rVert, \ell(\lVert p \rVert))$로 보내는 $H : M \to \mathbb{S}^{n-1} \times \mathbb{R}$과, $(u, s)$를 $(u, \varepsilon(s))$로 보내는 사상의 합성이다. $H$는 매끄럽고, $(u, s)$를 $2^su$로 보내는 매끄러운 역함수를 가지므로 미분동형이다. $\varepsilon$은 전사이고, $\varepsilon'(s) = 2\pi(-\sin 2\pi s, \cos 2\pi s)$의 두 성분이 함께 $0$이 되지 않으므로 좌표 하나를 지우는 $\mathbb{S}^1$의 차트로 쓰고 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (1)의 (iii)을 쓰면 국소 미분동형이다. 따라서 $G$도 전사인 국소 미분동형이다.

*$G$의 값이 같은 점은 한 궤도의 점이다.* $\ell(\lVert 2^kp \rVert) = k + \ell(\lVert p \rVert)$이므로 $G(2^kp) = G(p)$이다. 거꾸로 $G(p) = G(p')$이면 $p/\lVert p \rVert = p'/\lVert p' \rVert$이고 $k = \ell(\lVert p' \rVert) - \ell(\lVert p \rVert)$는 정수이다. 그러면 $\lVert p' \rVert = 2^k\lVert p \rVert$이고 $p' = 2^kp$이다.

따라서 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (3)에 의해 $F(q(p)) = G(p)$인 연속 단사 $F : \mathbb{Z} \backslash M \to \mathbb{S}^{n-1} \times \mathbb{S}^1$이 있다. 하우스도르프 공간으로 가는 연속 단사가 있으므로 $\mathbb{Z} \backslash M$은 하우스도르프이다(값이 다른 두 점을 가르는 열린집합의 역상을 잡는다). 작용으로 나눈 몫다양체의 (3)에 의해 (나)가 성립하고, (1)에 의해 몫다양체가 있으며 $q$는 국소 미분동형이다. $F$는 전단사이고, 모든 점 근방에서 $q$를 좁힌 미분동형의 역과 $G$의 합성이므로 국소 미분동형이다. [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (i)에 의해 $F$는 미분동형이다. $n = 1$이면 $\mathbb{S}^0 = \{1, -1\}$이므로 몫은 원 두 개의 서로소 합집합이다.

**3.** $p = e_1$이라 하자. $q(0) \ne q(e_1)$이다. $q(0)$을 품는 열린집합의 역상은 $0$을 품는 열린집합이므로, 충분히 작은 정수 $k$에서 $2^ke_1$을 품는다. $q(2^ke_1) = q(e_1)$이므로 $q(0)$을 품는 모든 열린집합은 $q(e_1)$을 품는다. 따라서 궤도공간은 하우스도르프가 아니다. 이 작용은 $0$을 고정하므로 (가)도 만족하지 않는다.
:::

:::exercise[국소 미분동형의 올은 가산이다]
$M$이 다양체이고 $D \subseteq M$이라 하자.

1. 모든 $d \in D$에 대하여 $O \cap D = \{d\}$인 열린집합 $O$가 있으면 $D$는 가산집합임을 보여라. $d$마다 $O$를 하나씩 고르지 않고 보여라.
2. $F : M \to N$이 다양체 사이의 국소 미분동형이면 모든 $q \in N$에서 $F^{-1}(q)$는 가산집합임을 보여라.
3. 군 $\Gamma$가 공집합이 아닌 다양체 $M$에 미분동형으로 작용하고 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 조건 (가)를 만족하면 $\Gamma$는 가산집합임을 보여라.
4. 3에서 $M \ne \emptyset$이라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** [[abstract-smooth-manifold|매끄러운 다양체]]의 (3)의 (i)에 의해 $M$의 위상에는 가산인 기저 $\mathcal{B}$가 있다. 단사 $\nu : \mathcal{B} \to \mathbb{N}$을 하나 정한다. $d \in D$이면 가정의 열린집합 $O$에 대하여 $d \in B \subseteq O$인 $B \in \mathcal{B}$가 있고, 이때 $B \cap D = \{d\}$이다. 그래서
$$
\begin{aligned}
&\{\nu(B) : B \in \mathcal{B}, \\
&\qquad B \cap D = \{d\}\}
\end{aligned}
$$
는 공집합이 아닌 $\mathbb{N}$의 부분집합이다. 그 가장 작은 원소를 $c(d)$라 하자. $c(d) = c(d') = \nu(B)$이면 $\{d\} = B \cap D = \{d'\}$이므로 $d = d'$이다. 곧 $c : D \to \mathbb{N}$은 단사이고, [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (2)의 (ii)에 의해 $D$는 가산집합이다. $c$는 $\mathcal{B}$와 $\nu$에서 정해지므로 점마다 고른 것이 없다.

**2.** $d \in F^{-1}(q)$이면 $d$를 품는 열린집합 $O$가 있어 $F|_O$는 단사이다. $O \cap F^{-1}(q)$의 점은 모두 $F$의 값이 $q$이므로 $O \cap F^{-1}(q) = \{d\}$이다. 1을 $D = F^{-1}(q)$에 쓴다.

**3.** $p \in M$을 하나 잡고, $p \in O$이고 $e$가 아닌 모든 $\gamma$에서 $\gamma \cdot O \cap O = \emptyset$인 열린집합 $O$를 하나 잡는다. $D = \{\gamma \cdot p : \gamma \in \Gamma\}$로 둔다. $\gamma \in \Gamma$이면 $\gamma \cdot O$는 $\gamma \cdot p$를 품는 열린집합이다. $\gamma' \cdot p \in \gamma \cdot O$이면 $(\gamma^{-1}\gamma') \cdot p \in O \cap (\gamma^{-1}\gamma') \cdot O$이므로 $\gamma^{-1}\gamma' = e$이다. 곧 $\gamma \cdot O \cap D = \{\gamma \cdot p\}$이고, 1에 의해 $D$는 가산집합이다. 같은 계산에서 $\gamma' \cdot p = \gamma \cdot p$이면 $\gamma' = \gamma$이므로, $\gamma$를 $\gamma \cdot p$로 보내는 $\Gamma \to D$는 단사이다. 다시 가산집합의 부분집합·상·곱집합의 (2)의 (ii)에 의해 $\Gamma$는 가산집합이다.

**4.** $M = \emptyset$이면 모든 군이 $M$에 꼭 하나의 방식으로 작용하고, 미분동형으로 작용한다는 것과 (가)는 따질 점이 없어 성립한다. 예를 들어 가산집합이 아닌 덧셈군 $\mathbb{R}$도 그렇다.
:::

:::exercise[매끄러운 함수가 구조를 정한다]
$M$과 $N$이 다양체라 하자.

1. 연속이라고 가정하지 않은 함수 $F : M \to N$이 매끄러운 것은 정확히 모든 $g \in C^\infty(N)$에서 $g \circ F \in C^\infty(M)$일 때임을 보여라.
2. 한 집합 $X$에 하우스도르프 위상과 매끄러운 구조의 쌍 $(\mathcal{T}, \mathcal{S})$, $(\mathcal{T}', \mathcal{S}')$이 주어졌고, 두 다양체의 매끄러운 함수 $X \to \mathbb{R}$ 전체의 집합이 같다고 하자. $\mathcal{T} = \mathcal{T}'$이고 $\mathcal{S} = \mathcal{S}'$임을 보여라.
:::

:::solution
**1.** $F$가 매끄러우면 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (2)의 (i)에 의해 $g \circ F$는 매끄럽다.

거꾸로 모든 $g \in C^\infty(N)$에서 $g \circ F \in C^\infty(M)$이라 하자. $p \in M$을 잡고 $F(p) \in V$인 $N$의 차트 $(V, y)$를 잡는다. $n$을 $N$의 차원이라 하자. 그 항목의 (6)에 의해 $f(F(p)) = 1$이고 $f \ge 0$이며 $\operatorname{supp} f \subseteq V$인 $f \in C^\infty(N)$이 있다. $f \circ F$는 가정에 의해 매끄러우므로 연속이고
$$
O = \{p' \in M : f(F(p')) > 0\}
$$
은 $p$를 품는 열린집합이다. $p' \in O$이면 $F(p') \in \operatorname{supp} f \subseteq V$이므로 $F(O) \subseteq V$이다.

$j \in \{1, \dots, n\}$마다 $y_j$를 $y$의 $j$번째 성분이라 하자. 그 항목의 (7)의 (i)에 의해 $V$에서 $fy_j$이고 $N - V$에서 $0$인 함수 $g_j$는 $C^\infty(N)$의 원소이다. $O$ 위에서
$$
y_j \circ F = \frac{g_j \circ F}{f \circ F}
$$
이고 분자와 분모는 매끄러우며 분모는 $0$이 되지 않으므로, 그 항목의 (5)에 의해 $y_j \circ F|_O$는 매끄럽다. 따라서 $y \circ F|_O : O \to \mathbb{R}^n$은 매끄럽고 그 값은 열린집합 $y(V)$에 든다. ($n = 0$이면 성분이 없고, $\mathbb{R}^0$으로 가는 함수는 모두 매끄럽다.) 그 항목의 (4)의 (ii)에 의해 $y^{-1} : y(V) \to V$는 매끄러우므로 $F|_O = y^{-1} \circ (y \circ F|_O)$는 매끄럽다.

이런 $O$ 전체는 $M$의 열린 덮개이다. $F$는 그 원소 하나하나에서 매끄러우므로 그 항목의 (2)의 (iii)에 의해 매끄럽다.

**2.** 항등사상 $i : (X, \mathcal{T}, \mathcal{S}) \to (X, \mathcal{T}', \mathcal{S}')$을 보자. 오른쪽의 매끄러운 함수 $g$마다 $g \circ i = g$는 가정에 의해 왼쪽에서도 매끄럽다. 1에 의해 $i$는 매끄럽다. 두 다양체의 자리를 바꾸면 $i^{-1}$도 매끄럽다. 따라서 $i$는 미분동형이고, 다양체 사이의 매끄러운 사상의 (4)의 (i)에 의해 위상동형사상이므로 $\mathcal{T} = \mathcal{T}'$이다. 이제 두 구조는 한 위상공간 위의 구조이므로 (4)의 (iv)에 의해 $\mathcal{S} = \mathcal{S}'$이다.
:::

:::exercise[멀어지는 점들에서 값 정하기]
$M$이 다양체이고 $A \subseteq \mathbb{N}$이며 $(p_j)_{j \in A}$가 $M$의 서로 다른 점의 가족이라 하자.

1. 다음 두 조건이 서로 같음을 보여라.
   - (a) 모든 콤팩트 집합 $C \subseteq M$에 대하여 $p_j \in C$인 $j \in A$는 유한 개이다.
   - (b) 모든 실수의 가족 $(a_j)_{j \in A}$에 대하여, 모든 $j \in A$에서 $f(p_j) = a_j$인 $f \in C^\infty(M)$이 있다.
2. $j \in \mathbb{N}$마다 $p_j = 1/(j+1)$이라 하자. $M = (0, 1)$이면 (b)가 성립하고 $M = \mathbb{R}$이면 성립하지 않음을 보이고, $M = \mathbb{R}$일 때 $f(p_j) = a_j$인 연속함수조차 없는 유계인 $(a_j)$를 하나 들어라.
:::

:::solution
**1.** *(a)이면 (b)이다.* $A = \emptyset$이면 $f = 0$이 된다. $A \ne \emptyset$이라 하자. (a)와 [[compact-exhaustion-of-a-manifold|콤팩트 소진과 국소 유한 덮개]]의 (5)의 (ii)에 의해 가족 $(\{p_j\})_{j \in A}$는 국소 유한하다. 그 부분 가족도 국소 유한하고 한 점 집합은 닫혀 있으므로, (5)의 (i)에 의해 $j \in A$마다
$$
O_j = M - \{p_i : i \in A,\ i \ne j\}
$$
는 열린집합이다. $p$가 어느 $p_i$도 아니면 $p$는 모든 $O_j$에 들고, $p = p_j$이면 $p \in O_j$이다($p_i$들은 서로 다르다). 따라서 $O_j$들은 $M$을 덮는다.

[[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (2)의 (ii)에 의해 모든 $j \in A$에서 $\operatorname{supp} \sigma_j \subseteq O_j$인 매끄러운 단위분할 $(\sigma_j)_{j \in A}$가 있다. $i \ne j$이면 $p_i \notin O_j$이므로 $\sigma_j(p_i) = 0$이고, $\sum_j \sigma_j(p_i) = 1$에서 $\sigma_i(p_i) = 1$이다. $\operatorname{supp}(a_j\sigma_j) \subseteq \operatorname{supp} \sigma_j$이므로 받침의 가족은 국소 유한하고, 그 항목의 (1)에 의해
$$
f = \sum_{j \in A} a_j\sigma_j
$$
는 매끄럽다. $f(p_i) = a_i$이다.

*(b)이면 (a)이다.* $a_j = j$로 둔 (b)의 $f$를 잡는다. $C \subseteq M$이 콤팩트하면 $f(C)$는 $\mathbb{R}$의 콤팩트 집합이므로([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)) 유계이다. $f(C) \subseteq [-r, r]$이면 $p_j \in C$인 $j$는 $j \le r$을 만족하므로 유한 개이다.

**2.** $C \subseteq (0, 1)$이 콤팩트하면 공집합이거나 가장 작은 원소 $c > 0$을 갖고, $p_j \in C$이면 $1/(j+1) \ge c$이므로 그런 $j$는 유한 개이다. 1에 의해 $M = (0, 1)$에서 (b)가 성립한다. $M = \mathbb{R}$에서는 콤팩트 집합 $[0, 1]$이 모든 $p_j$를 품으므로 (a)가 거짓이고, 1에 의해 (b)도 거짓이다.

$a_j = (-1)^j$로 두자. $f : \mathbb{R} \to \mathbb{R}$가 연속이면 $p_j$가 $0$으로 수렴하므로 $f(p_j)$는 $f(0)$으로 수렴한다. 그러나 $(-1)^j$는 수렴하지 않으므로 모든 $j$에서 $f(p_j) = (-1)^j$인 연속함수는 없다.
:::
