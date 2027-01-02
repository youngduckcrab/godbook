---
title: 드람 코호몰로지
title_en: "De Rham Cohomology"
aliases: ["닫힌 형식과 완전 형식(다양체)", "드람 코호몰로지류", "드람 류", "드람 복합체", "드람 코호몰로지의 곱", "de Rham cohomology class", "de Rham complex", "closed form on a manifold", "exact form on a manifold"]
kind: definition
field: differential-geometry
msc: ["58A12", "14F40"]
level: grad
summary: "다양체 위의 닫힌 형식과 완전 형식을 정의하고, 닫힌 형식 전체를 완전 형식 전체로 나눈 벡터공간을 드람 코호몰로지라 부른다. 매끄러운 사상의 당김과 쐐기곱이 드람 코호몰로지에도 정해진다는 것, 0차 코호몰로지가 국소 상수 함수 전체라는 것, 별 모양 열린집합에서는 1차 이상이 모두 0이라는 것을 증명한다."
requires: [abstract-smooth-manifold, smooth-map-between-abstract-manifolds, differential-and-curves, differential-form-on-a-manifold, exterior-derivative-on-a-manifold, closed-and-exact-forms, poincare-lemma-for-forms, star-shaped-open-set-in-rn, angle-form-is-not-exact, chain-complex, chain-map-and-induced-map, quotient-module, modules-vector-spaces-and-abelian-groups, locally-constant-function, connected-component, dimension]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "De Rham cohomology; Poincaré lemma, 9-cohomology.tex:1–57, 262–281"
    checked: original
    note: "닫힌 형식과 완전 형식(2–6행), 코호몰로지의 정의(25–31행), 당김이 유도하는 사상(38–40행), 별 모양 열린집합에서의 푸앵카레 보조정리(46–55행)가 이 항목의 정의와 (2), (6)에 해당한다. 0차와 차원보다 큰 차수의 계산은 262–281행의 연습문제이다. 예시 '구멍이 하나 있는 평면'은 13–23행의 예와 같은 대상이다."
  - ref: sadun-differential-forms
    loc: "5장 De Rham Cohomology, 1절 Closed and exact forms와 2절 Pullbacks in Cohomology, p.33–35; 2장 Stokes' Theorem, Exercise 7, p.16"
    checked: original
    note: "0-형식 가운데 0만 완전 형식으로 부르는 약속, 국소 상수 함수, 쐐기곱이 류에 정해진다는 계산이 p.33–34에 있다. 출처는 류 위의 당김을 다른 기호로 구별하고 이 항목은 같은 기호를 쓴다. 예시 '구멍이 하나 있는 평면'의 형식은 p.16의 Exercise 7과 같은 대상이다."
  - ref: chua-differential-geometry
    loc: "De Rham cohomology, dg.tex:2404–2452, 2514–2547"
    checked: original
    note: "정의와, 차원보다 큰 차수·0차·당김·합성·미분동형에 관한 성질이 (1), (2), (4)에 해당한다. 별 모양 열린집합의 푸앵카레 보조정리는 2514–2547행이고 (6)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
형식과 당김 $F^*\omega$, 제한 $\omega|_O$는 [[differential-form-on-a-manifold|다양체 위의 미분형식]], $d$는 [[exterior-derivative-on-a-manifold|다양체의 외미분]]의 것이다. $M$, $N$, $L$은 차원이 $m$, $n$, $\ell$인 [[abstract-smooth-manifold|매끄러운 다양체]]이다. $k$가 정수이고 $k < 0$이면 $\Omega^k(M) = \{0\}$이고 거기에서 나가는 $d$는 $0$이라 한다.

**닫힌 형식과 완전 형식.** $\omega \in \Omega^k(M)$이라 하자. $d\omega = 0$이면 $\omega$를 **닫힌 형식**(closed form)이라 한다. $d\eta = \omega$인 $\eta \in \Omega^{k-1}(M)$이 있으면 $\omega$를 **완전 형식**(exact form)이라 한다. 그래서 $0$-형식 가운데 완전 형식은 $0$뿐이다. 닫힌 $k$-형식 전체를 $Z^k(M)$, 완전 $k$-형식 전체를 $B^k(M)$으로 쓴다.

**드람 코호몰로지.** 아래 (1)에 의해 $B^k(M)$은 실벡터공간 $Z^k(M)$의 부분공간이다. [[quotient-module|몫공간]]
$$
H^k(M) = Z^k(M) / B^k(M)
$$
을 $M$의 $k$차 **드람 코호몰로지**(de Rham cohomology)라 하고, 닫힌 형식 $\omega$의 잉여류를 $[\omega]$로 써서 $\omega$의 **코호몰로지류**라 한다. 벡터공간을 가군으로 보는 것은 [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)이다. 군의 코호몰로지에도 $H$라는 글자를 쓰지만, 괄호 안에 다양체 하나만 적은 $H^k(M)$은 늘 드람 코호몰로지이다.

다음이 성립한다.

1. (사슬 복합체) $C_p = \Omega^{-p}(M)$, $\partial_p = d : \Omega^{-p}(M) \to \Omega^{-p+1}(M)$으로 두면 $(C_p)_{p \in \mathbb{Z}}$는 $\mathbb{R}$-가군의 [[chain-complex|사슬 복합체]]이고, 그 $-k$번째 호몰로지 가군이 $H^k(M)$이다. 이것을 $C(M)$으로 쓴다. 닫힌 $k$-형식 $\omega$, $\omega'$에서 $[\omega] = [\omega']$인 것은 정확히 $\omega - \omega'$이 완전 형식일 때이다. $k < 0$이거나 $k > m$이면 $H^k(M) = \{0\}$이고, $M = \emptyset$이면 모든 $k$에서 그렇다.
2. (당김) $F : M \to N$이 매끄러우면 모든 닫힌 형식 $\omega \in \Omega^k(N)$에서 $F^*[\omega] = [F^*\omega]$인 선형사상 $F^* : H^k(N) \to H^k(M)$이 꼭 하나 있다. 항등사상이 유도하는 것은 항등사상이고, $G : L \to M$이 매끄러우면 $(F \circ G)^* = G^* \circ F^*$이다. $F$가 미분동형이면 $F^*$는 동형사상이다. $O \subseteq M$이 열린집합이면 포함사상이 유도하는 것을 $[\omega]|_O = [\omega|_O]$로 쓴다.
3. (곱) $[\omega] \in H^k(M)$, $[\eta] \in H^l(M)$에 대하여
   $$
   [\omega] \wedge [\eta] = [\omega \wedge \eta]
   $$
   는 대표 $\omega$, $\eta$에 따르지 않는다. 이 곱은 각각에 대해 선형이고 결합법칙을 만족하며, 상수함수 $1$의 류가 항등원이고
   $$
   [\omega] \wedge [\eta] = (-1)^{kl}\,[\eta] \wedge [\omega]
   $$
   이다. 또 (2)의 $F^*$는 곱을 보존한다.
4. ($0$차) $Z^0(M)$은 [[locally-constant-function|국소 상수 함수]] $M \to \mathbb{R}$ 전체이고 $B^0(M) = \{0\}$이다. 그래서 $f$를 $[f]$로 보내는 것은 국소 상수 함수 전체에서 $H^0(M)$으로의 동형사상이다. $M$의 연결 성분이 $r$개이면 $\dim H^0(M) = r$이다($r = 0$이어도 된다). 연결 성분이 무한히 많으면 $H^0(M)$은 유한차원이 아니다. 특히 $M$이 공집합이 아니고 연결이면 $H^0(M)$은 $[1]$이 생성하는 $1$차원 공간이다.
5. (서로소 합집합) $U$, $V$가 $M$의 열린집합이고 $M = U \cup V$, $U \cap V = \emptyset$이면
   $$
   c \to (c|_U,\ c|_V)
   $$
   는 $H^k(M)$에서 $H^k(U) \oplus H^k(V)$로의 동형사상이다.
6. (푸앵카레 보조정리) $M$이 한 점이거나, $m \ge 1$이고 $\mathbb{R}^m$의 [[star-shaped-open-set-in-rn|별 모양 열린집합]]과 미분동형이면 $H^0(M)$은 $1$차원이고 모든 $k \ge 1$에서 $H^k(M) = \{0\}$이다. $\mathbb{R}^m$의 공집합이 아닌 볼록 열린집합은 별 모양 열린집합이다.
7. (유클리드 공간의 형식과의 관계) $m \ge 1$이고 $O \subseteq \mathbb{R}^m$이 열린집합이며 $\omega \in \Omega^k(O)$라 하자. $\omega$가 닫힌 형식인 것은 정확히 [[closed-and-exact-forms|유클리드 공간의 닫힌 형식]]일 때이다. $k \ge 1$이고 $\omega$가 이 항목의 뜻으로 완전 형식이면 그 항목의 뜻으로도 완전 형식이다. 그래서 $\omega$가 닫힌 형식이고 그 항목의 뜻으로 완전 형식이 아니면 $[\omega] \ne 0$이다.
:::

:::english
A form $\omega \in \Omega^k(M)$ is **closed** if $d\omega = 0$ and **exact** if $\omega = d\eta$ for some $\eta \in \Omega^{k-1}(M)$, where $\Omega^k(M) = \{0\}$ for $k < 0$. With $Z^k(M)$ and $B^k(M)$ the spaces of closed and exact $k$-forms, $H^k(M) = Z^k(M)/B^k(M)$ is the $k$-th **de Rham cohomology** of $M$, and $[\omega]$ is the **cohomology class** of $\omega$.

1. (Chain complex) $C_p = \Omega^{-p}(M)$ with $\partial_p = d$ is a chain complex $C(M)$ of $\mathbb{R}$-modules whose homology in degree $-k$ is $H^k(M)$. It is zero if $k < 0$ or $k > m$, and for all $k$ if $M = \emptyset$.
2. (Pullback) A smooth $F : M \to N$ induces a linear map $F^*[\omega] = [F^*\omega]$, with $\mathrm{id}^* = \mathrm{id}$ and $(F \circ G)^* = G^* \circ F^*$. A diffeomorphism induces isomorphisms.
3. (Product) $[\omega] \wedge [\eta] = [\omega \wedge \eta]$ is well defined, bilinear and associative with unit $[1]$, satisfies $[\omega] \wedge [\eta] = (-1)^{kl}[\eta] \wedge [\omega]$ and is preserved by $F^*$.
4. (Degree zero) $H^0(M)$ is the space of locally constant functions. Its dimension is the number of components if this is finite, and it is infinite-dimensional otherwise.
5. (Disjoint union) If $M = U \cup V$ with $U$, $V$ open and disjoint, restriction gives $H^k(M) \cong H^k(U) \oplus H^k(V)$.
6. (Poincaré lemma) If $M$ is a point or is diffeomorphic to a star-shaped open subset of $\mathbb{R}^m$, $m \ge 1$, then $\dim H^0(M) = 1$ and $H^k(M) = \{0\}$ for $k \ge 1$. Nonempty convex open sets are star-shaped.
7. (Euclidean forms) For $O \subseteq \mathbb{R}^m$ open, a smooth form is closed in this sense exactly when it is closed in the sense of the earlier course. If it is exact here it is exact there, so a closed form that is not exact there has a nonzero class.
:::

## 직관

함수 $f$를 미분하면 $df$가 되고, $df$를 한 번 더 미분하면 $0$입니다. 그래서 어떤 $1$-형식이 함수의 미분인지 알고 싶으면 먼저 그 외미분이 $0$인지 봅니다. 이것은 근방만 보고 할 수 있는 검사입니다. 검사를 통과하고도 함수의 미분이 아닌 것이 있으면, 그 까닭은 점의 근방이 아니라 다양체 전체의 모양에 있습니다. (6)에 따르면 차트 안의 작은 공에서는 $1$차 이상의 모든 차수에서 검사를 통과한 형식이 늘 완전 형식이기 때문입니다.

드람 코호몰로지는 검사를 통과한 형식 전체를 완전 형식 전체로 나누어, 통과하고도 완전하지 않은 형식이 얼마나 다양한지를 재는 공간입니다. $Z^k(M)$과 $B^k(M)$은 대개 무한차원인데도 몫은 작은 경우가 많습니다. 차수마다 공간이 하나씩 있고, 당김 덕분에 매끄러운 사상이 이 공간들 사이의 선형사상으로 옮겨집니다.

가군의 사슬 복합체는 차수를 하나씩 낮추고 외미분은 하나씩 높입니다. (1)에서 번호의 부호를 바꾼 것은 이미 증명한 사슬 복합체의 정리를 그대로 쓰기 위해서입니다. 형식 대신 단체나 연속 사상으로 만든 코호몰로지와 견주는 드람 정리는 이 강의에서 다루지 않습니다.

## 증명

:::idea
$d \circ d = 0$이 $B^k(M) \subseteq Z^k(M)$을 주고, 당김이 $d$와 바뀐다는 것이 (2)를, 부호가 붙은 곱의 미분법이 (3)을 준다. 나머지는 앞에서 증명한 사실을 류의 말로 옮긴 것이다.
:::

:::hint
$\omega$, $\eta$가 닫힌 형식이고 대표를 $\omega + d\alpha$로 바꾸면 $\omega \wedge \eta$는 $d\alpha \wedge \eta$만큼 바뀐다. 이것은 무엇의 외미분인가?
:::

:::proof
**(1).** $d$는 선형이고 $d \circ d = 0$이므로 $(C_p)$는 사슬 복합체이다. $\operatorname{Ker}\partial_{-k} = Z^k(M)$이고 $\operatorname{Ran}\partial_{-k+1}$은 $\Omega^{k-1}(M)$의 상 $B^k(M)$이므로, 사슬 복합체의 정의와 (1)에 의해 $B^k(M)$은 $Z^k(M)$의 부분공간이고 $-k$번째 호몰로지 가군은 $H^k(M)$이다. 류가 같을 조건은 사슬 복합체의 (2)이다. $k < 0$이면 정의에 의해, $k > m$이면 다양체 위의 미분형식의 (2)의 (iii)에 의해 $\Omega^k(M) = \{0\}$이므로 $H^k(M) = \{0\}$이다. $M = \emptyset$이면 모든 $\Omega^k(M)$의 원소가 하나뿐이다.

**(2).** [[exterior-derivative-on-a-manifold|다양체의 외미분]]의 (3)에 의해 $F^*(d\omega) = d(F^*\omega)$이므로 $F^*$는 $C(N)$에서 $C(M)$으로의 [[chain-map-and-induced-map|사슬 사상]]이다. 사슬 사상과 유도 사상의 (2)와 (3)이 첫 두 문장을 준다. 항등사상과 합성의 당김은 다양체 위의 미분형식의 (4)의 (ii)이다. $F$가 미분동형이면 $(F^{-1})^*$가 $F^*$의 역이다. 포함사상에 의한 당김은 제한이다.

**(3).** $\omega$, $\eta$가 닫힌 형식이면 $d(\omega \wedge \eta) = d\omega \wedge \eta + (-1)^k\,\omega \wedge d\eta = 0$이다. $\alpha \in \Omega^{k-1}(M)$, $\beta \in \Omega^{l-1}(M)$이면
$$
\begin{aligned}
&(\omega + d\alpha) \wedge (\eta + d\beta) - \omega \wedge \eta \\
&\ = d\alpha \wedge (\eta + d\beta) + \omega \wedge d\beta \\
&\ = d\bigl(\alpha \wedge (\eta + d\beta)\bigr) \\
&\quad + d\bigl((-1)^k\,\omega \wedge \beta\bigr)
\end{aligned}
$$
이다. $k = 0$이면 $\alpha = 0$이고 $l = 0$이면 $\beta = 0$이며, 그 항은 $0$이다. 그러므로 류는 대표에 따르지 않는다. 선형성, 결합법칙, 부호, $F^*$와의 관계는 형식의 쐐기곱에서 성립하므로 류에서도 성립한다. 상수함수 $1$은 닫힌 형식이고 $1 \wedge \omega = \omega$이다.

**(4).** $f \in C^\infty(M)$이라 하자. $df = 0$이면 모든 점에서 $d_pf = 0$이므로 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (5)에 의해 $f$는 국소 상수이다. 거꾸로 국소 상수 함수는 매끄럽고 모든 점의 어떤 근방에서 상수이므로 외미분이 $0$이다. $\Omega^{-1}(M) = \{0\}$이므로 $B^0(M) = \{0\}$이다.

$M$의 [[connected-component|연결 성분]]은 매끄러운 다양체의 (3)의 (iii)에 의해 열린집합이므로, 국소 상수 함수의 (5)에 의해 $f$가 국소 상수인 것은 정확히 $f$가 성분마다 상수일 때이다. 성분이 $C_1, \dots, C_r$뿐이면, $C_i$에서 $1$이고 나머지에서 $0$인 함수 $r$개가 그 전체의 기저이다. 그러므로 $H^0(M)$의 [[dimension|차원]]은 $r$이다. $r = 0$인 것은 $M = \emptyset$일 때이다. 성분이 무한히 많으면 서로 다른 성분 $r$개를 잡아 만든 이런 함수 $r$개가 일차독립이고, $r$은 얼마든지 클 수 있으므로 유한차원이 아니다.

**(5).** $\omega \in \Omega^k(M)$을 $(\omega|_U, \omega|_V)$로 보내는 것은 $d$와 바뀌므로 $C(M)$에서 [[chain-complex|직합]] $C(U) \oplus C(V)$로의 사슬 사상이다. $\{U, V\}$는 겹치지 않는 열린 덮개이므로 다양체 위의 미분형식의 (6)의 (i)에 의해 차수마다 전단사이다. 그러므로 사슬 동형사상이고 사슬 사상과 유도 사상의 (5)와 (7)의 (i)에 의해 진술의 사상은 동형사상이다.

**(6).** 한 점은 연결이고 $0$차원이므로 (1)과 (4)에서 나온다. $m \ge 1$이라 하자. (2)에 의해 $M$을 $\mathbb{R}^m$의 별 모양 열린집합 $O$로 보아도 된다. ℝⁿ 의 별 모양 열린집합의 (2)에 의해 $O$는 공집합이 아니고 연결이므로 $H^0(O)$는 $1$차원이다. $k \ge 1$이고 $\omega \in \Omega^k(O)$가 닫힌 형식이라 하자. $\omega$의 계수는 모두 매끄러우므로 [[poincare-lemma-for-forms|미분형식의 푸앵카레 보조정리]]의 (1)의 (ii)에 의해 $\operatorname{K}_p\omega$는 모든 $r$에서 $r$번 연속미분가능하고, 같은 항목의 (3)에 의해 $d(\operatorname{K}_p\omega) = \omega$이다. 다양체 위의 미분형식의 (5)의 (i)에 의해 $\operatorname{K}_p\omega \in \Omega^{k-1}(O)$이므로 $\omega$는 완전 형식이다. 마지막 문장은 별 모양 열린집합의 (1)이다.

**(7).** $O$ 위의 매끄러운 형식은 모든 $r$에서 $r$번 연속미분가능한 형식이고 두 외미분은 같다(다양체 위의 미분형식의 (5)의 (i)과 다양체의 외미분의 (1)). 그래서 닫힌 형식이라는 말은 같다. $\eta \in \Omega^{k-1}(O)$이면 $\eta$는 연속미분가능하므로 $\omega = d\eta$는 유클리드 공간의 뜻으로도 완전 형식이다. 이 항목의 뜻으로 $\omega$가 완전하지 않으면 $[\omega] \ne 0$이다.
:::

## 예시와 반례

:::example[구멍이 하나 있는 평면]
$\mathbb{R}^2 - \{0\}$ 위의 각 형식
$$
\vartheta = \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}
$$
은 닫힌 형식이지만 [[angle-form-is-not-exact|완전 형식이 아닙니다]]. (7)에 의해 $H^1(\mathbb{R}^2 - \{0\})$에서 $[\vartheta] \ne 0$입니다. 반평면 $\{x_1 > 0\}$으로 제한하면 볼록 열린집합이므로 (6)에 의해 류가 $0$이 됩니다. $x_1 > 0$에서 $\arctan(x_2/x_1)$의 외미분이 $\vartheta$입니다.
:::

:::example[열린구간 몇 개의 합집합]
$M$이 서로 만나지 않는 열린구간 $r$개의 합집합이면 (5)를 거듭 쓰고 (6)을 써서 $\dim H^0(M) = r$이고 $H^1(M) = \{0\}$입니다. 구간마다 부정적분을 잡으면 $f(t)\,dt$가 함수의 미분이 됩니다.
:::

:::counterexample[닫힌 형식이 아닌 것을 곱할 때]
$\mathbb{R}^2$에서 $dx_2$는 완전 형식이고 류가 $0$입니다. 닫힌 형식이 아닌 $0$-형식 $x_1$을 곱한 $x_1\,dx_2$는 외미분이 $dx_1 \wedge dx_2 \ne 0$이므로 닫힌 형식조차 아닙니다. (3)의 곱은 닫힌 형식끼리 곱할 때만 류에 정해집니다.
:::

## 확인 질문

:::check[$m$차원 다양체에서 $m$-형식은 모두 닫힌 형식인가? 모두 완전 형식인가?]
$\Omega^{m+1}(M) = \{0\}$이므로 모두 닫힌 형식입니다. 완전 형식인지는 $M$에 따라 다릅니다. $M = \mathbb{R}^m$이고 $m \ge 1$이면 (6)에 의해 모두 완전 형식이고, $M$이 한 점이면 $0$이 아닌 상수함수는 완전 형식이 아닙니다.
:::

:::check[$F : M \to N$이 단사이면 $F^* : H^k(N) \to H^k(M)$은 전사인가?]
아닙니다. 포함사상 $\mathbb{R}^2 - \{0\} \to \mathbb{R}^2$은 단사이지만 $H^1(\mathbb{R}^2) = \{0\}$이고 $H^1(\mathbb{R}^2 - \{0\}) \ne \{0\}$입니다.
:::
