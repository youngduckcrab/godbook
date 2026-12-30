---
title: 여제한 사상
title_en: Corestriction
aliases: [여제한, 코호몰로지의 여제한, 코호몰로지의 이행 사상, 제한한 뒤 여제한하기, corestriction map, transfer in cohomology]
kind: theorem
field: group-theory
msc: ["20J06"]
level: undergrad
summary: 지표가 유한한 부분군의 코호몰로지에서 큰 군의 코호몰로지로 가는 여제한 사상을 샤피로 보조정리와 잉여류의 대표에 대한 합으로 만든다. 제한한 뒤 여제한하면 지표를 곱한 것이 된다. 0차와 1차에서는 코사이클의 식을 적고, 계수와 연결 준동형, 부분군의 추이와 어울린다는 것을 보인다.
requires: [group, subgroup, left-coset, lagrange-theorem, schreier-transversal, sum-over-a-finite-set-in-an-abelian-group, choice-function, g-module, cohomology-groups-of-a-group, crossed-homomorphism, induced-maps-in-group-cohomology, long-exact-sequence-in-group-cohomology, coinduced-module-of-functions, shapiro-lemma, restriction-and-inflation]
proof: full
sources:
  - ref: lim-cohomology-of-p-adic-fields
    loc: "2.2절 p.17, Proposition 2.7 p.18; 3.2절 p.27"
    checked: original
    note: "출처는 Cor 를 샤피로 보조정리의 동형과, 사상 f ↦ Σ g_k f(g_k^{-1}) 이 유도하는 사상의 합성으로 정한다. 이 항목의 정의와 같다. Cor ∘ Res = [G : H] 를 출처는 사영 분해 위의 준동형으로 계산하고, 이 항목은 샤피로 보조정리의 (6)과 p ∘ j = [G : H] 로 얻는다. 이 항목은 1-코사이클의 식 (3)의 (ii)와 (5), (6)도 이 정의에서 증명한다. 예시 '노름 사상'의 등식은 출처가 p.27 에서 정규부분군 H 에 대하여 Nm_G 를 Nm_H 와 Nm_{G/H} 의 합성으로 쓰는 것과 같다."
  - ref: class-field-theory-lean
    loc: "Functors/Corestriction.lean:116 (cores₀_obj), 138 (cores₀), 198 (cores_obj), 276 (commSqₙ), 290 (cores_res)"
    checked: original
    note: "출처는 여제한을 0차에서 잉여류에 대한 합으로 정한 다음 차원 이동의 귀납으로 모든 차수에 정한다. cores_res 는 제한한 뒤 여제한한 것이 지표를 곱한 것이라는 진술이고 이 항목의 (2)이다. 이 항목은 정의를 달리하므로 증명도 다르다. 0차의 값은 (3)의 (i)에서 같고, (5)에 의해 연결 준동형과 어울린다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$G$가 [[group|군]]이고 $e$가 그 항등원이며, $H$가 $G$의 [[subgroup|부분군]]이고 그 [[lagrange-theorem|지표]]가 유한하다고 하자. $A$가 [[g-module|G-가군]]이고 $\kappa : H \to G$가 포함 함수라 하자. 왼쪽 대표계 $T$와 대표 $\operatorname{rep}_T(g) \in T \cap gH$는 [[schreier-transversal|슈라이어 대표계]]의 것이고, 지표가 유한하므로 $H$의 왼쪽 대표계가 있다. $\operatorname{Coind}_H^G(A)$, $\operatorname{Coind}_H^G(w)$, $\operatorname{sh}_A^n$, $j_A^H$는 [[shapiro-lemma|샤피로 보조정리]]의 것, $w_*$는 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 것, $\operatorname{res}$는 [[restriction-and-inflation|제한 사상과 팽창 사상]]의 것이다. $H^n$과 $[f]$는 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 것이고 합은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $n$은 정수이다.

**대표에 대한 합.** $T$가 $H$의 왼쪽 대표계일 때, $f \in \operatorname{Coind}_H^G(A)$에 대하여
$$
p_H^G(f) = \sum_{t \in T} t\,f(t^{-1})
$$
로 정한다. 아래 (1)에 의해 이 값은 $T$에 상관없고, $p_H^G : \operatorname{Coind}_H^G(A) \to A$는 $G$-준동형이다. 가군을 밝혀야 하면 $p_{H,A}^G$로 쓴다.

**여제한 사상.** $\operatorname{sh}_A^n : H^n(G, \operatorname{Coind}_H^G(A)) \to H^n(H, A)$는 동형사상이다.
$$
\begin{aligned}
&\operatorname{cor}_H^G = (p_H^G)_* \circ (\operatorname{sh}_A^n)^{-1} : \\
&\quad H^n(H, A) \to H^n(G, A)
\end{aligned}
$$
를 **여제한 사상**(corestriction map)이라 한다. 기호에 차수 $n$은 적지 않는다.

다음이 성립한다.

1. (대표에 대한 합)
   - (i) $p_H^G(f)$는 $T$에 상관없고 $p_H^G$는 $G$-준동형이다.
   - (ii) 모든 $a \in A$에서 $p_H^G(j_A^H(a)) = [G : H] \cdot a$이다.
   - (iii) $B$가 $G$-가군이고 $w : A \to B$가 $G$-준동형이면 $p_{H,B}^G \circ \operatorname{Coind}_H^G(w) = w \circ p_{H,A}^G$이다.
2. (제한한 뒤의 여제한) 모든 $\xi \in H^n(G, A)$에서
   $$
   \operatorname{cor}_H^G(\operatorname{res}_H^G(\xi)) = [G : H] \cdot \xi
   $$
   이다.
3. (낮은 차수의 식) $T$가 $H$의 왼쪽 대표계라 하자.
   - (i) $b \in A^H$이면 $\sum_{t \in T} tb \in A^G$이고 $\operatorname{cor}_H^G[b] = [\sum_{t \in T} tb]$이다.
   - (ii) $f \in Z^1(H, A)$라 하자. $g \in G$, $t \in T$에 대하여 $t_g = \operatorname{rep}_T(gt)$로 쓰면 $t_g^{-1}gt \in H$이다. $g$에서의 값이
     $$
     \sum_{t \in T} t_g\,f(t_g^{-1}gt)
     $$
     인 함수 $G \to A$는 $Z^1(G, A)$의 원소이고, 그 류가 $\operatorname{cor}_H^G[f]$이다.
4. (계수의 자연성) $B$가 $G$-가군이고 $w : A \to B$가 $G$-준동형이면 $w_* \circ \operatorname{cor}_H^G = \operatorname{cor}_H^G \circ w_*$이다.
5. (연결 준동형) $0 \to A \to B \to C \to 0$이 $G$에 대하여 [[long-exact-sequence-in-group-cohomology|들어올림 조건]]을 만족하는 $G$-가군의 짧은 완전열이고, $G$와 $H$에 대한 그 연결 준동형을 $\delta^n$, $\delta_H^n$이라 하면 $\operatorname{cor}_H^G \circ \delta_H^n = \delta^n \circ \operatorname{cor}_H^G$이다.
6. (추이) $K$가 $H$의 부분군이고 $H$에서 $K$의 지표가 유한하면, $G$에서 $K$의 지표는 유한하고 $\operatorname{cor}_H^G \circ \operatorname{cor}_K^H = \operatorname{cor}_K^G$이다.
7. (양 끝) $\operatorname{cor}_G^G$는 항등함수이다. $G$가 유한군이고 $n \ge 1$이면 $\operatorname{cor}_{\{e\}}^G$의 정의역은 $\{0\}$이고, 이때 (2)는 모든 $\xi \in H^n(G, A)$에서 $|G| \cdot \xi = 0$이라는 말이다.
:::

:::english
Let $G$ be a group with identity $e$ and $H$ a subgroup of $G$ of finite index. Let $A$ be a $G$-module and $\kappa : H \to G$ the inclusion. Left transversals $T$ and representatives $\operatorname{rep}_T(g) \in T \cap gH$ are those of the entry on Schreier transversals, and since the index is finite, $H$ has a left transversal. $\operatorname{Coind}_H^G(A)$, $\operatorname{Coind}_H^G(w)$, $\operatorname{sh}_A^n$ and $j_A^H$ are those of the entry on Shapiro's lemma, $w_*$ is that of the entry on induced maps, and $\operatorname{res}$ that of the entry on restriction and inflation. $H^n$ and $[f]$ are those of the entry on cohomology groups, and sums are those of the entry on sums over a finite set in an abelian group. $n$ is an integer.

**The sum over representatives.** If $T$ is a left transversal of $H$, then for $f \in \operatorname{Coind}_H^G(A)$ we put
$$
p_H^G(f) = \sum_{t \in T} t\,f(t^{-1}).
$$
By (1) below this value does not depend on $T$, and $p_H^G : \operatorname{Coind}_H^G(A) \to A$ is a $G$-homomorphism. If the module has to be specified, we write $p_{H,A}^G$.

**Corestriction.** $\operatorname{sh}_A^n : H^n(G, \operatorname{Coind}_H^G(A)) \to H^n(H, A)$ is an isomorphism. The map
$$
\begin{aligned}
&\operatorname{cor}_H^G = (p_H^G)_* \circ (\operatorname{sh}_A^n)^{-1} : \\
&\quad H^n(H, A) \to H^n(G, A)
\end{aligned}
$$
is called the **corestriction map**. The degree $n$ is not written in the symbol.

The following hold.

1. (The sum over representatives)
   - (i) $p_H^G(f)$ does not depend on $T$, and $p_H^G$ is a $G$-homomorphism.
   - (ii) $p_H^G(j_A^H(a)) = [G : H] \cdot a$ for all $a \in A$.
   - (iii) If $B$ is a $G$-module and $w : A \to B$ a $G$-homomorphism, then $p_{H,B}^G \circ \operatorname{Coind}_H^G(w) = w \circ p_{H,A}^G$.
2. (Corestriction after restriction) For all $\xi \in H^n(G, A)$,
   $$
   \operatorname{cor}_H^G(\operatorname{res}_H^G(\xi)) = [G : H] \cdot \xi.
   $$
3. (Formulas in low degrees) Let $T$ be a left transversal of $H$.
   - (i) If $b \in A^H$, then $\sum_{t \in T} tb \in A^G$ and $\operatorname{cor}_H^G[b] = [\sum_{t \in T} tb]$.
   - (ii) Let $f \in Z^1(H, A)$. For $g \in G$ and $t \in T$ write $t_g = \operatorname{rep}_T(gt)$; then $t_g^{-1}gt \in H$. The function $G \to A$ whose value at $g$ is
     $$
     \sum_{t \in T} t_g\,f(t_g^{-1}gt)
     $$
     is an element of $Z^1(G, A)$, and its class is $\operatorname{cor}_H^G[f]$.
4. (Naturality in the coefficients) If $B$ is a $G$-module and $w : A \to B$ a $G$-homomorphism, then $w_* \circ \operatorname{cor}_H^G = \operatorname{cor}_H^G \circ w_*$.
5. (Connecting homomorphisms) Let $0 \to A \to B \to C \to 0$ be a short exact sequence of $G$-modules satisfying the lifting condition for $G$, and let $\delta^n$, $\delta_H^n$ be its connecting homomorphisms for $G$ and $H$. Then $\operatorname{cor}_H^G \circ \delta_H^n = \delta^n \circ \operatorname{cor}_H^G$.
6. (Transitivity) If $K$ is a subgroup of $H$ of finite index in $H$, then $K$ has finite index in $G$ and $\operatorname{cor}_H^G \circ \operatorname{cor}_K^H = \operatorname{cor}_K^G$.
7. (Extreme cases) $\operatorname{cor}_G^G$ is the identity. If $G$ is finite and $n \ge 1$, the domain of $\operatorname{cor}_{\{e\}}^G$ is $\{0\}$, and then (2) says that $|G| \cdot \xi = 0$ for all $\xi \in H^n(G, A)$.
:::

## 직관

$0$차에서 생각하면 여제한은 자연스러운 물음의 답입니다. $H$가 움직이지 않는 원소 $b$에서 $G$가 움직이지 않는 원소를 만들고 싶습니다. $G$의 원소로 $b$를 옮긴 것을 모두 더하면 되는데, $H$의 원소로는 움직이지 않으므로 잉여류 $tH$마다 $tb$ 하나씩만 더하면 충분합니다. $H = \{e\}$이고 $G$가 유한군이면 이것은 노름 사상입니다.

높은 차수로 올리려면 $H$의 코호몰로지를 $G$의 코호몰로지로 바꾸어 읽어야 하고, 그 일을 샤피로 보조정리가 합니다. $H^n(H, A)$를 $G$의 쌍대유도한 가군 계수 코호몰로지로 바꾼 다음, 가군에서 가군으로 가는 $G$-준동형 $p_H^G$로 대표에 대한 합을 합니다. 합하는 일이 계수에서만 일어나므로 코사슬을 직접 고칠 필요가 없습니다.

(2)는 계수에서 이미 보입니다. $a$를 함수 $j_A^H(a)$로 바꾸었다가 대표에 대해 합하면 $t\,t^{-1}a = a$가 $[G : H]$번 더해집니다. 이 등식이 여제한의 가장 큰 쓸모입니다. 어떤 류가 $H$에 제한해서 $0$이 되면, 그 류는 지표를 곱해 $0$이 되는 류입니다.

## 증명

:::idea
계수의 등식 $p_H^G \circ j_A^H = [G : H]$와 샤피로 보조정리의 (6)을 이으면 (2)가 나온다. $1$차의 식은 샤피로 동형사상으로 $[f]$에 가는 $G$의 코사이클을 직접 적어서 얻는다. (5)와 (6)은 맞는 쌍의 네모를 이어 붙인다.
:::

:::hint
$T$의 대표 $t$를 $th$($h \in H$)로 바꾸면 $th\,f(h^{-1}t^{-1})$은 어떻게 되는가?
:::

:::hint
(3)의 (ii)에서는 $\tilde{u}(ht^{-1}) = f(h)$인 함수 $\tilde{u} : G \to A$를 만들고, $g$마다 $x$를 $\tilde{u}(xg) - \tilde{u}(x)$로 보내는 함수를 본다.
:::

:::hint
(6)에서는 $K$에서 쌍대유도한 함수 $f$를 $x \in G$마다 $H$ 위의 함수 $h$에서 $f(hx)$로 읽고 $p_K^H$를 쓴다.
:::

:::proof
**(1)** (i) $h \in H$이면 $th\,f((th)^{-1}) = th\,f(h^{-1}t^{-1}) = th\,h^{-1}f(t^{-1}) = t\,f(t^{-1})$이다. 곧 $t\,f(t^{-1})$은 잉여류 $tH$로 정해진다. $T'$도 왼쪽 대표계이면 $t$를 $\operatorname{rep}_{T'}(t)$로 보내는 함수 $T \to T'$은 전단사이고 $\operatorname{rep}_{T'}(t) \in tH$이므로, 합의 (3)에 의해 두 대표계에 대한 합은 같다.

$p_H^G$가 덧셈을 보존하는 것은 합의 (4)이다. $g \in G$라 하자. $g^{-1}T = \{g^{-1}t : t \in T\}$도 왼쪽 대표계이다. 잉여류 $xH$의 대표는 $T \cap gxH$의 원소 $t$에 대한 $g^{-1}t$ 하나뿐이기 때문이다. 따라서
$$
\begin{aligned}
p_H^G(gf) &= \sum_{t \in T} t\,f(t^{-1}g) \\
&= g \sum_{t \in T} (g^{-1}t)\,f((g^{-1}t)^{-1}) \\
&= g\,p_H^G(f)
\end{aligned}
$$
이다.

(ii) $j_A^H(a)$의 $t^{-1}$에서의 값은 $t^{-1}a$이므로 합은 $a$를 $|T|$번 더한 것이고, 슈라이어 대표계의 (1)의 (iv)에 의해 $|T| = [G : H]$이다.

(iii) $\sum_{t \in T} t\,w(f(t^{-1})) = w\bigl(\sum_{t \in T} t\,f(t^{-1})\bigr)$이다.

**(2)** 샤피로 보조정리의 (6)에 의해 $\operatorname{res}_H^G = \operatorname{sh}_A^n \circ (j_A^H)_*$이다. 따라서
$$
\begin{aligned}
\operatorname{cor}_H^G \circ \operatorname{res}_H^G &= (p_H^G)_* \circ (j_A^H)_* \\
&= (p_H^G \circ j_A^H)_*
\end{aligned}
$$
이다. (1)의 (ii)에 의해 $p_H^G \circ j_A^H$는 $[G : H]$를 곱하는 함수이므로, 유도 사상의 (2)와 (3)에 의해 오른쪽은 $[G : H]$를 곱하는 함수이다.

**(3)** (i) $f_b : G \to A$를 값이 $b$뿐인 함수라 하자. $h \in H$이면 $f_b(hx) = b = hb = h\,f_b(x)$이므로 $f_b \in \operatorname{Coind}_H^G(A)$이고, $g \in G$이면 $gf_b = f_b$이다. $f_b(e) = b$이므로 $\operatorname{sh}_A^0[f_b] = [b]$이고, $\operatorname{cor}_H^G[b] = [p_H^G(f_b)] = [\sum_{t \in T} tb]$이다.

(ii) $T^{-1} = \{t^{-1} : t \in T\}$은 슈라이어 대표계의 (1)의 (v)에 의해 $H$의 오른쪽 잉여류마다 원소를 하나씩 가지므로, $G$의 원소는 $ht^{-1}$($h \in H$, $t \in T$) 꼴로 한 가지로 적힌다. 함수 $\tilde{u} : G \to A$를 $\tilde{u}(ht^{-1}) = f(h)$로 정하자. $h \in H$이고 $x = h't^{-1}$이면
$$
\begin{aligned}
\tilde{u}(hx) &= f(hh') \\
&= f(h) + h\,f(h') \\
&= f(h) + h\,\tilde{u}(x)
\end{aligned}
$$
이다. $g \in G$에 대하여 $F(g) : G \to A$를 $F(g)(x) = \tilde{u}(xg) - \tilde{u}(x)$로 정하자. 위의 등식을 $xg$와 $x$에 쓰면 $F(g)(hx) = h\,F(g)(x)$이므로 $F(g) \in \operatorname{Coind}_H^G(A)$이다. [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]] $M_G(A)$에서 $F(g) = g\tilde{u} - \tilde{u}$이므로 [[crossed-homomorphism|교차 준동형]]에서 본 대로 $F$는 교차 준동형이고, 따라서 $F \in Z^1(G, \operatorname{Coind}_H^G(A))$이다.

$h \in H$이면
$$
\begin{aligned}
F(h)(e) &= \tilde{u}(h) - \tilde{u}(e) \\
&= f(h) + h\,\tilde{u}(e) - \tilde{u}(e)
\end{aligned}
$$
이다. 곧 $\operatorname{sh}_A^1[F]$를 나타내는 코사이클은 $f$에 $1$-코경계 $d^0(\tilde{u}(e))$를 더한 것이므로 $\operatorname{sh}_A^1[F] = [f]$이다. 따라서 $\operatorname{cor}_H^G[f] = [p_H^G \circ F]$이고, $p_H^G \circ F$는 $1$-코사이클이다. $t \in T$이면 $\tilde{u}(t^{-1}) = f(e) = 0$이므로
$$
(p_H^G \circ F)(g) = \sum_{t \in T} t\,\tilde{u}(t^{-1}g)
$$
이다. $g$를 정하고 $s \in T$에 대하여 $s_g = \operatorname{rep}_T(gs)$라 하면, $s$를 $s_g$로 보내는 함수 $T \to T$는 전단사이다. $\operatorname{rep}_T(gs) = \operatorname{rep}_T(gs')$이면 $gsH = gs'H$이고 $sH = s'H$이므로 $s = s'$이고, $T$가 유한집합이기 때문이다. $t = s_g$이면
$$
t^{-1}g = (s_g^{-1}gs)\,s^{-1}, \qquad s_g^{-1}gs \in H
$$
이므로 $\tilde{u}(t^{-1}g) = f(s_g^{-1}gs)$이다. 합의 (3)으로 $t$를 $s$로 바꾸면 주어진 식이 된다.

**(4)** 샤피로 보조정리의 (1)의 (ii)에 의해 $\operatorname{ev}_B^H \circ \operatorname{Coind}_H^G(w) = w \circ \operatorname{ev}_A^H$이므로, 유도 사상의 (2)에 의해 $\operatorname{sh}_B^n \circ \operatorname{Coind}_H^G(w)_* = w_* \circ \operatorname{sh}_A^n$이다. 이것과 (1)의 (iii)에 의해
$$
\begin{aligned}
&w_* \circ (p_{H,A}^G)_* \circ (\operatorname{sh}_A^n)^{-1} \\
&\ = (p_{H,B}^G)_* \circ \operatorname{Coind}_H^G(w)_* \circ (\operatorname{sh}_A^n)^{-1} \\
&\ = (p_{H,B}^G)_* \circ (\operatorname{sh}_B^n)^{-1} \circ w_*
\end{aligned}
$$
이다.

**(5)** 두 화살표를 $u : A \to B$, $v : B \to C$라 하자. 긴 완전열의 (7)에 의해 이 열은 $H$에 대하여도 들어올림 조건을 만족한다. 먼저
$$
\begin{aligned}
0 &\to \operatorname{Coind}_H^G(A) \\
&\to \operatorname{Coind}_H^G(B) \\
&\to \operatorname{Coind}_H^G(C) \to 0
\end{aligned}
$$
이 $G$에 대하여 들어올림 조건을 만족하는 $G$-가군의 짧은 완전열임을 보인다. 긴 완전열의 (1)의 (ii)에 의해 (나)이면 (다)이므로 (다)와 (가)를 보면 된다. (다)이면 샤피로 보조정리의 (4)의 (ii)이다. $G$가 유한군이라 하자. $u \circ f = 0$이면 $f = 0$이고, $v \circ f = 0$인 $f \in \operatorname{Coind}_H^G(B)$는 $f = u \circ f'$인 $f' : G \to A$를 하나 갖는다. $u(f'(hx)) = h\,f(x) = u(h\,f'(x))$이고 $u$가 단사이므로 $f' \in \operatorname{Coind}_H^G(A)$이다. $f \in \operatorname{Coind}_H^G(C)$라 하자. $T$가 유한집합이므로 [[choice-function|선택함수]]의 (5)에 의해 $t \in T$마다 $v(b_t) = f(t^{-1})$인 $b_t \in B$를 하나씩 고를 수 있다. $\tilde{f}(ht^{-1}) = h\,b_t$로 정한 $\tilde{f} : G \to B$는 $\operatorname{Coind}_H^G(B)$의 원소이고 $v(\tilde{f}(ht^{-1})) = h\,f(t^{-1}) = f(ht^{-1})$이다. 따라서 짧은 완전열이고 (가)가 성립한다.

이 열의 연결 준동형을 $\hat{\delta}^n$이라 하자. $(\kappa, \operatorname{ev}_A^H)$, $(\kappa, \operatorname{ev}_B^H)$, $(\kappa, \operatorname{ev}_C^H)$는 맞는 쌍이고 값을 읽는 함수는 $u$, $v$와 바꿔 쓸 수 있으므로, 긴 완전열의 (5)에 의해 $\operatorname{sh}_A^{n+1} \circ \hat{\delta}^n = \delta_H^n \circ \operatorname{sh}_C^n$이다. (1)의 (iii)에 의해 $p_{H,A}^G$, $p_{H,B}^G$, $p_{H,C}^G$도 두 열을 잇고, 긴 완전열의 (5)를 $\varphi = i_G$에 쓰면 $(p_{H,A}^G)_* \circ \hat{\delta}^n = \delta^n \circ (p_{H,C}^G)_*$이다. 따라서
$$
\begin{aligned}
&(p_{H,A}^G)_* \circ (\operatorname{sh}_A^{n+1})^{-1} \circ \delta_H^n \\
&\quad = (p_{H,A}^G)_* \circ \hat{\delta}^n \circ (\operatorname{sh}_C^n)^{-1} \\
&\quad = \delta^n \circ (p_{H,C}^G)_* \circ (\operatorname{sh}_C^n)^{-1}
\end{aligned}
$$
이다.

**(6)** $S$를 $H$에서 $K$의 왼쪽 대표계라 하자. $g \in G$는 $g = th$($t \in T$, $h \in H$)로, $h$는 $h = sk$($s \in S$, $k \in K$)로 각각 한 가지로 적힌다. 따라서 $g$는 $g = (ts)k$로 적히고 $t$, $s$는 하나뿐이다. 곧 $(t, s)$를 $ts$로 보내는 함수 $T \times S \to G$는 단사이고 그 상은 $G$에서 $K$의 왼쪽 대표계이다. 특히 $G$에서 $K$의 지표는 유한하다.

$f \in \operatorname{Coind}_K^G(A)$와 $x \in G$에 대하여 $h \in H$에서의 값이 $f(hx)$인 함수를 $f_x$라 하자. $k \in K$이면 $f_x(kh) = f(khx) = k\,f_x(h)$이므로 $f_x \in \operatorname{Coind}_K^H(A)$이다. $\Phi(f) : G \to A$를 $\Phi(f)(x) = p_K^H(f_x)$로 정하자. $h \in H$이면 $f_{hx}(h') = f(h'hx) = (h f_x)(h')$이므로 (1)의 (i)에 의해 $\Phi(f)(hx) = h\,\Phi(f)(x)$이다. 또 $(gf)_x = f_{xg}$이므로 $\Phi(gf)(x) = \Phi(f)(xg)$이다. 따라서 $\Phi : \operatorname{Coind}_K^G(A) \to \operatorname{Coind}_H^G(A)$는 $G$-준동형이다. 또
$$
\begin{aligned}
p_H^G(\Phi(f)) &= \sum_{t \in T} t \sum_{s \in S} s\,f(s^{-1}t^{-1}) \\
&= p_K^G(f)
\end{aligned}
$$
이다. 끝의 등호는 합의 (9)와 (3)이다.

$r : \operatorname{Coind}_K^G(A) \to \operatorname{Coind}_K^H(A)$를 $r(f) = f_e$, 곧 $f$를 $H$에 제한하는 함수라 하자. $r(hf) = f_h = h\,r(f)$이므로 $(\kappa, r)$은 맞는 쌍이다. $\kappa' : K \to H$가 포함 함수이면 $\operatorname{ev}_A^K : \operatorname{Coind}_K^G(A) \to A$는 $r$과, $\operatorname{Coind}_K^H(A)$에서 $e$에서의 값을 읽는 함수의 합성이다. 또 $\operatorname{ev}_A^H(\Phi(f)) = p_K^H(r(f))$이다.

$\eta \in H^n(K, A)$라 하고, $G$와 $K$에 대한 샤피로 동형사상으로 $\eta$에 가는 $\xi \in H^n(G, \operatorname{Coind}_K^G(A))$를 잡자. $\zeta = H^n(\kappa, r)(\xi)$는 $H$와 $K$에 대한 샤피로 동형사상으로 $\eta$에 간다. 따라서
$$
\begin{aligned}
\operatorname{cor}_K^H(\eta) &= (p_K^H)_*(\zeta) \\
&= H^n(\kappa, p_K^H \circ r)(\xi) \\
&= H^n(\kappa, \operatorname{ev}_A^H \circ \Phi)(\xi) \\
&= \operatorname{sh}_A^n(\Phi_*(\xi))
\end{aligned}
$$
이다. 여기서 $\operatorname{sh}_A^n$은 $G$와 $H$에 대한 것이다. 그러므로
$$
\begin{aligned}
&\operatorname{cor}_H^G(\operatorname{cor}_K^H(\eta)) \\
&\quad = (p_H^G)_*(\Phi_*(\xi)) \\
&\quad = (p_K^G)_*(\xi) = \operatorname{cor}_K^G(\eta)
\end{aligned}
$$
이다.

**(7)** $H = G$이면 $T = \{e\}$로 잡을 수 있고 $p_G^G(f) = f(e) = \operatorname{ev}_A^G(f)$이다. $\kappa = i_G$이므로 $\operatorname{sh}_A^n = (\operatorname{ev}_A^G)_*$이고 $\operatorname{cor}_G^G$는 항등함수이다. $H = \{e\}$이고 $n \ge 1$이면 군의 코호몰로지 군의 (3)에 의해 $H^n(\{e\}, A) = \{0\}$이므로 (2)의 왼쪽은 $0$이고, $[G : \{e\}] = |G|$이다.
:::

## 예시와 반례

:::example[노름 사상]
$G$가 유한군이고 $H = \{e\}$이면 $T = G$이고, $0$차에서 $\operatorname{cor}_{\{e\}}^G$는 $a \in A$를 $\sum_{g \in G} ga = \operatorname{Nm}_G(a)$의 류로 보냅니다. $H$가 유한군 $G$의 임의의 부분군이면 (6)에 의해 $\operatorname{Nm}_G(a) = \sum_{t \in T} t\operatorname{Nm}_H(a)$입니다.
:::

:::example[정수의 덧셈군]
$G = (\mathbb{Z}, +)$, $H = m\mathbb{Z}$($m$은 자연수)이고 $A$가 자명한 가군이라 합시다. $T = \{0, 1, \dots, m - 1\}$입니다. 준동형 $f : m\mathbb{Z} \to A$에서 (3)의 (ii)를 $g = 1$에 쓰면, $t < m - 1$일 때 $t_g = t + 1$이고 $f$에 넣는 원소는 $0$이며, $t = m - 1$일 때 $t_g = 0$이고 넣는 원소는 $m$입니다. 따라서 $\operatorname{cor}_H^G[f]$는 $1$을 $f(m)$으로 보내는 준동형 $\mathbb{Z} \to A$의 류입니다. $f$가 $\psi : \mathbb{Z} \to A$를 제한한 것이면 $f(m) = m \cdot \psi(1)$이고, (2)와 맞습니다.
:::

:::counterexample[여제한한 뒤의 제한은 지표를 곱한 것이 아니다]
$G = S_3$, $H = \{e, \sigma, \sigma^2\}$, $\sigma = (1\ 2\ 3)$이고 $A = \mathbb{Z}_3$이 자명한 가군이라 합시다. $\psi(\sigma) = [1]$인 준동형 $\psi : H \to \mathbb{Z}_3$의 류에 $\operatorname{cor}_H^G$를 쓰면 준동형 $S_3 \to \mathbb{Z}_3$의 류를 얻습니다. 그런 준동형은 위수가 $2$인 세 호환을 $0$으로 보내고 호환들이 $S_3$을 생성하므로 $0$뿐입니다. 따라서 $\operatorname{res}_H^G(\operatorname{cor}_H^G[\psi]) = 0$이지만 $[G : H] \cdot [\psi] = 2 \cdot [\psi] \ne 0$입니다.
:::

## 확인 질문

:::check[$H$의 지표가 유한하고 $\operatorname{res}_H^G(\xi) = 0$이면 $\xi$에 대해 무엇을 알 수 있는가?]
(2)에 의해 $[G : H] \cdot \xi = \operatorname{cor}_H^G(0) = 0$입니다. $\xi$의 위수는 유한하고 $[G : H]$를 나눕니다. $\xi = 0$이라고는 할 수 없습니다. $H = \{e\}$가 그런 예입니다.
:::

:::check[(3)의 (ii)의 $1$-코사이클은 $T$에 따라 달라지는가?]
함수는 달라질 수 있지만 류는 달라지지 않습니다. 류는 모두 $\operatorname{cor}_H^G[f]$이고, 정의에 쓴 $p_H^G$와 샤피로 동형사상은 $T$와 상관이 없기 때문입니다. $H = \{e\}$이면 $f = 0$이므로 언제나 $0$입니다.
:::
