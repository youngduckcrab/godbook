---
title: 평평한 경계에서의 정칙성
title_en: Regularity at a Flat Boundary
aliases: [반상자에서의 정칙성, 접선 방향의 차분몫, 높은 차수의 반사 연장, tangential difference quotients, regularity near a flat boundary, higher order reflection]
kind: theorem
field: partial-differential-equations
msc: ["35B65", "35J15", "46E35"]
level: grad
summary: 평평한 바닥에서 0 인 타원형 방정식의 약한 해가 바닥까지 두 번 약하게 미분된다는 것을 증명한다. 바닥과 나란한 방향은 차분몫으로 다루고 바닥에 수직인 방향의 도함수는 방정식에서 얻는다. 자료의 차수를 올리면 해의 차수도 올라가고, 바닥 너머로 늘이는 방법으로 해가 바닥까지 매끄러운 함수로 주어진다는 것을 보인다.
requires: [open-set-in-metric-space, interior-and-closure, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, higher-sobolev-spaces-and-continuity, weak-solution-of-the-dirichlet-problem, difference-quotients-and-interior-regularity, product-and-change-of-variables-in-h1, change-of-variables-in-l2, zero-extension-and-zero-on-a-ball, smooth-bump-functions, smooth-map-on-a-subset, mean-value-theorem, mollification-in-l2, orthogonal-decomposition-of-a-hilbert-space, vanishing-boundary-values-criterion, invertibility-of-vandermonde-matrix, integral-on-an-open-set, k-times-continuously-differentiable, divergence-theorem-on-smooth-domains]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Regularity at the Boundary 소절의 반공간에 대한 명제 (elliptic.tex:5322–5346)와 그 증명 (elliptic.tex:5348 아래), 그 앞의 준비 (elliptic.tex:5270–5318); 반공간 너머로 늘이기 (sobolev.tex:2492–2507), 폐포에서의 소볼레프 보조정리 (sobolev.tex:3334–3339)"
    checked: original
    note: "출처는 계수가 매끄러운 2차의 작용소를 반공간과 공의 교집합에서 다루고, 경계에서 0 인 경우와 경계 조건이 없는 시험함수의 경우를 함께 진술하며, 모든 차수의 노름 부등식을 적는다. 접선 방향의 도함수를 먼저 얻고 수직 방향의 도함수는 그 뒤에 얻는 순서는 같다. 여기서는 바닥에서 0 인 경우만 다루고, (1)에서는 계수가 한 번 연속미분가능하다고만 가정하며, 노름 부등식은 (1)에만 적는다. (3)처럼 바닥 너머로 늘여 연속인 함수를 얻는 길은 sobolev.tex 에도 있다. 거기서는 뒤집은 값들을 섞어 반공간의 함수를 늘이고, 확장 성질이 있는 열린집합에서 폐포까지 연속이라는 것을 얻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $r > 0$이다. $\mathbb{R}^n$의 점을 $x = (x', x_n)$으로 쓰고($n = 1$이면 $x'$은 없다)
$$
\begin{aligned}
Q_r &= \{x : \text{모든 } i\text{에서 } |x_i| < r\}, \\
Q_r^+ &= \{x \in Q_r : x_n > 0\}
\end{aligned}
$$
로 둔다. $\{x \in Q_r : x_n = 0\}$을 $Q_r^+$의 바닥이라 한다. $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{M}_g$와 $\mathsf{M}_A$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]], $\mathbf{H}^k(\Omega)$와 $\partial_\alpha$는 [[higher-sobolev-spaces-and-continuity|더 높은 차수의 소볼레프 공간과 연속성]]의 것이다.

**경계까지 미분가능한 함수.** $\Omega$가 $\mathbb{R}^n$의 유계 [[open-set-in-metric-space|열린집합]]이고 $k$가 $0$ 이상인 정수라 하자. [[interior-and-closure|폐포]] $\overline{\Omega}$에서 연속인 $U : \overline{\Omega} \to \mathbb{R}$가 $\Omega$에서 [[k-times-continuously-differentiable|k번 연속미분가능]]하고, 길이가 $k$ 이하인 모든 번호 열 $\alpha$에서 $\partial_\alpha U$가 $\overline{\Omega}$까지 연속으로 늘어날 때 $U \in C^k(\overline{\Omega})$로 쓴다. 늘인 함수도 $\partial_\alpha U$로 쓴다. 모든 $k$에서 $U \in C^k(\overline{\Omega})$이면 $U \in C^\infty(\overline{\Omega})$로 쓴다. $k = 1$이면 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 $C^1(\overline{\Omega})$과 같다. $U$를 $\Omega$로 제한한 함수가 주는 원소도 $J_\Omega U$로 쓴다.

**가정 (B).** $A = (a_{il})$의 성분은 $C^1(\overline{Q_r^+})$의 원소이고, $c > 0$이 모든 $x \in Q_r^+$와 $\xi \in \mathbb{R}^n$에서 $\langle A(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2$을 만족한다. $A(x)$는 대칭이 아니어도 된다. $f \in \mathbf{L}^2(Q_r^+)$이고, $u \in \mathbf{H}^1(Q_r^+)$는 $Q_r^+$에서
$$
-\operatorname{div}(A\operatorname{grad} u) = f
$$
를 약한 꼴로 만족하며([[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]), 모든 $\chi \in C_c^\infty(Q_r)$([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]])에서 $\mathsf{M}_\chi u \in \mathbf{H}^1_0(Q_r^+)$이다. 마지막 조건을 $u$가 **바닥에서 $0$이다**라고 읽는다.

$0 < s < r$이라 하자. 다음이 성립한다.

1. (두 번의 미분) 가정 (B)가 성립하면 $\operatorname{res}_{Q_s^+}u \in \mathbf{H}^2(Q_s^+)$이고, $n$, $A$, $c$, $r$, $s$만으로 정해지는 실수 $C$가 있어
   $$
   \begin{aligned}
   &\lVert \operatorname{res}_{Q_s^+}u \rVert_{\mathbf{H}^2} \\
   &\quad \le C\bigl(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1}\bigr)
   \end{aligned}
   $$
   이다.
2. (높은 차수) 가정 (B)에 더해 $A$의 성분이 $C^\infty(\overline{Q_r^+})$의 원소라 하자.
   - (i) $k$가 $0$ 이상인 정수이고 $f \in \mathbf{H}^k(Q_r^+)$이면 $\operatorname{res}_{Q_s^+}u \in \mathbf{H}^{k+2}(Q_s^+)$이다.
   - (ii) $f = J_{Q_r^+}f_0$이고 $f_0 \in C^\infty(\overline{Q_r^+})$이면 $\operatorname{res}_{Q_s^+}u = J_{Q_s^+}U$인 $U \in C^\infty(\overline{Q_s^+})$가 정확히 하나 있다.
3. (바닥까지 연속인 함수로 읽기) $k$가 $0$ 이상인 정수이고 $w \in \mathbf{H}^{n+k}(Q_r^+)$이면 $\operatorname{res}_{Q_s^+}w = J_{Q_s^+}U$인 $U \in C^k(\overline{Q_s^+})$가 정확히 하나 있다. $w$가 바닥에서 $0$일 필요는 없다.
:::

:::english
Write $x = (x', x_n)$, $Q_r = \{|x_i| < r \text{ for all } i\}$, $Q_r^+ = \{x \in Q_r : x_n > 0\}$. For a bounded open set $\Omega$, $C^k(\overline{\Omega})$ is the set of continuous $U$ on $\overline{\Omega}$ that are $k$ times continuously differentiable in $\Omega$ and whose partial derivatives of order at most $k$ extend continuously to $\overline{\Omega}$; $C^\infty(\overline{\Omega})$ is the intersection of these.

**Assumption (B).** The entries of $A$ are in $C^1(\overline{Q_r^+})$, $\langle A(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2$ with $c > 0$ (no symmetry), $f \in \mathbf{L}^2(Q_r^+)$, $u \in \mathbf{H}^1(Q_r^+)$ satisfies $-\operatorname{div}(A\operatorname{grad} u) = f$ in weak form, and $\mathsf{M}_\chi u \in \mathbf{H}^1_0(Q_r^+)$ for all $\chi \in C_c^\infty(Q_r)$ (that is, $u$ vanishes on the bottom).

Let $0 < s < r$.

1. Under (B), $\operatorname{res}_{Q_s^+}u \in \mathbf{H}^2(Q_s^+)$ with norm at most $C(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1})$, where $C$ depends only on $n$, $A$, $c$, $r$, $s$.
2. Assume in addition that the entries of $A$ are in $C^\infty(\overline{Q_r^+})$. (i) If $f \in \mathbf{H}^k(Q_r^+)$, then $\operatorname{res}_{Q_s^+}u \in \mathbf{H}^{k+2}(Q_s^+)$. (ii) If $f = J_{Q_r^+}f_0$ with $f_0 \in C^\infty(\overline{Q_r^+})$, there is exactly one $U \in C^\infty(\overline{Q_s^+})$ with $\operatorname{res}_{Q_s^+}u = J_{Q_s^+}U$.
3. If $w \in \mathbf{H}^{n+k}(Q_r^+)$, there is exactly one $U \in C^k(\overline{Q_s^+})$ with $\operatorname{res}_{Q_s^+}w = J_{Q_s^+}U$. Here $w$ need not vanish on the bottom.
:::

## 직관

영역의 안쪽에서는 해를 조금 옮겨 원래의 해와 견주는 차분몫으로 두 번째 도함수를 얻었습니다. 경계 가까이에서 막히는 까닭은, 옮긴 해가 영역 밖으로 나가거나 경계에서 $0$이라는 조건을 잃기 때문입니다.

바닥이 평평하면 바닥과 나란한 방향으로는 마음대로 옮길 수 있습니다. 옮긴 뒤에도 바닥은 바닥이고 거기서 $0$이라는 조건도 그대로입니다. 그래서 두 번의 미분 가운데 한 번이라도 나란한 방향인 것은 모두 안쪽에서와 같은 방법으로 얻습니다. 남는 것은 수직 방향으로 두 번 미분한 것 하나뿐입니다. 이것은 방정식이 줍니다. 평면에서 $-\operatorname{lap} u = f$라면 $\partial_2\partial_2u = -f - \partial_1\partial_1u$이고, 오른쪽은 이미 아는 것입니다.

차수를 올릴 때도 같은 일을 되풀이합니다. 나란한 방향의 도함수 $\mathsf{D}_ju$는 다시 바닥에서 $0$이고 같은 꼴의 방정식을 만족합니다. 수직 방향의 도함수는 바닥에서 $0$이 아니므로 그렇게 할 수 없고, 다시 방정식에서 꺼냅니다.

모든 차수의 약한 도함수가 있다는 것에서 바닥까지 매끄러운 함수를 얻으려면, 안쪽에서만 쓸 수 있는 정리를 바닥에서도 쓸 수 있어야 합니다. 바닥 너머로 $u$를 늘여 바닥을 안쪽으로 만드는 것이 (3)의 방법입니다. 거울처럼 뒤집기만 하면 바닥에서 꺾일 수 있으므로, 여러 배율로 뒤집은 것을 알맞은 계수로 더해 도함수까지 맞춥니다.

## 증명

:::idea
해를 잘라 내어 반공간 전체의 방정식으로 바꾸고, 바닥과 나란한 방향의 차분몫을 시험 원소로 씁니다. 수직 방향의 두 번째 도함수는 안쪽에서 성립하는 방정식을 풀어 얻습니다. (2)의 (i)은 $k$에 관한 귀납법이고, $\mathsf{D}_ju$도 바닥에서 $0$이라는 것을 확인하는 것이 고비입니다. (3)은 방데르몽드 행렬로 계수를 정한 연장입니다.
:::

:::hint
$\widetilde{w} \in \mathbf{H}^1_0(H)$이고 $H$가 반공간이라 합시다. $j \le n - 1$이면 $\Delta_{h,j}\widetilde{w}$도 $\mathbf{H}^1_0(H)$의 원소입니다. $h \to 0$일 때 극한도 그렇다는 것을 직교 여공간으로 보일 수 있을까요?
:::

:::hint
바닥 너머 $x_n < 0$에서 $\sum_k c_kw(x', -x_n/k)$로 늘인 것의 $x_n$ 방향의 도함수를 구해 보세요. $l$번 미분하면 계수가 $c_k$에서 $c_k(-1/k)^l$으로 바뀝니다. 바닥에서 이어지려면 이 계수들의 합이 얼마여야 할까요?
:::

:::proof
$H = \{x \in \mathbb{R}^n : x_n > 0\}$이라 한다. $Q_r^+ = Q_r \cap H$이다. $j \le n - 1$이고 $h \ne 0$이면 $x$를 $x + he_j$로 보내는 평행이동은 $H$를 $H$로 보낸다.

**1의 증명.** *잘라내기.* $s < s_1 < s_2 < r$인 $s_1$, $s_2$를 잡는다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)에 의해 $Q_{s_1}$에서 $1$이고 $\overline{Q_{s_2}}$ 밖에서 $0$인 $\eta \in C_c^\infty(Q_r)$이 있다. $w = \mathsf{M}_\eta u$라 하면 가정에 의해 $w \in \mathbf{H}^1_0(Q_r^+)$이고, [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $\mathsf{D}_lw = \mathsf{M}_\eta\mathsf{D}_lu + \mathsf{M}_{\partial_l\eta}u$이다. $b_i = \sum_l a_{il}\partial_l\eta$는 $C^1(\overline{Q_r^+})$의 원소이므로 $\mathsf{M}_{b_i}u \in \mathbf{H}^1(Q_r^+)$이다. $v = J\varphi$이고 $\varphi \in C_c^\infty(Q_r^+)$이면 $\mathsf{M}_\eta\mathsf{D}_iv = \mathsf{D}_i(\mathsf{M}_\eta v) - \mathsf{M}_{\partial_i\eta}v$이므로
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}w \rangle \\
&= \langle \mathsf{D}(\mathsf{M}_\eta v), \mathsf{M}_A\mathsf{D}u \rangle \\
&\quad - \sum_i\langle v, \mathsf{M}_{\partial_i\eta}(\mathsf{M}_A\mathsf{D}u)_i \rangle \\
&\quad + \sum_i\langle \mathsf{D}_iv, \mathsf{M}_{b_i}u \rangle
\end{aligned}
$$
이고, $u$의 방정식과 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 이것은 $\langle v, g \rangle$와 같다. 여기서
$$
\begin{aligned}
g &= \mathsf{M}_\eta f - \sum_i\mathsf{M}_{\partial_i\eta}(\mathsf{M}_A\mathsf{D}u)_i \\
&\quad - \sum_i\mathsf{D}_i(\mathsf{M}_{b_i}u)
\end{aligned}
$$
이다. $f$와 $u$에 상관없는 $C_1$이 있어 $\lVert g \rVert + \lVert w \rVert_{\mathbf{H}^1} \le C_1(\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1})$이고, $w$, $\mathsf{D}_lw$, $g$를 $Q_r^+ - \overline{Q_{s_2}}$로 제한하면 모두 $0$이다.

*반공간으로.* $\overline{Q_{s_2}}$를 품는 열린집합에서 $1$이고 콤팩트 집합 $K_1 \subseteq Q_r$ 밖에서 $0$인 매끄러운 $\chi : \mathbb{R}^n \to [0, 1]$을 잡는다. $Q_r^+$에서 $B = \chi A + (1 - \chi)cI_n$, $H - Q_r^+$에서 $B = cI_n$으로 둔다. $H$는 두 열린집합 $Q_r^+$와 $H - K_1$의 합집합이고 뒤의 것에서 $B = cI_n$이므로, $B = (b_{il})$의 성분은 $H$에서 연속미분가능하며 성분과 그 편도함수는 유계이다. 모든 $x \in H$에서 $\langle B(x)\xi, \xi \rangle \ge c\lVert \xi \rVert^2$이다. 모든 $|\partial_mb_{il}|$가 $M$ 이하라 하자. $\widetilde{w} = \operatorname{ext}_Hw$, $\widetilde{g} = \operatorname{ext}_Hg$라 하면 [[zero-extension-and-zero-on-a-ball|영 연장과 공 위에서 0 인 원소]]의 (1)의 (i)에 의해 $\widetilde{w} \in \mathbf{H}^1_0(H)$이고 $\mathsf{D}_l\widetilde{w} = \operatorname{ext}_H(\mathsf{D}_lw)$이다. $\varphi \in C_c^\infty(H)$이면 $\chi\varphi$를 $Q_r^+$로 제한한 함수는 $K_1$과 $\varphi$가 $0$이 아닌 곳의 폐포의 교집합 밖에서 $0$이고, 이 교집합은 $Q_r \cap H$에 포함되는 콤팩트 집합이다. 이것을 $w$의 방정식에 넣는다. $\mathsf{D}\widetilde{w}$와 $\widetilde{g}$는 $\overline{Q_{s_2}}$ 밖에서 $0$이고 그 둘레에서 $\chi = 1$이므로 $v = J_H\varphi$에서
$$
\langle \mathsf{D}v, \mathsf{M}_B\mathsf{D}\widetilde{w} \rangle = \langle v, \widetilde{g} \rangle \qquad (*)
$$
이다. 두 쪽은 $v$에 대하여 연속이므로 $(*)$는 모든 $v \in \mathbf{H}^1_0(H)$에서 성립한다.

*나란한 방향.* $j \le n - 1$이라 하자. [[difference-quotients-and-interior-regularity|차분몫과 안쪽 정칙성]]의 차분몫을 $V = \Omega = H$로 쓰고 $\Delta_h = \Delta_{h,j}$로 줄인다. 평행이동 $T(x) = x + he_j$는 $H$의 미분동형이므로 공간 𝐇¹₀(Ω)의 (4)에 의해 $T^*$는 $\mathbf{H}^1_0(H)$를 지킨다. 그러므로 $z = \Delta_h\widetilde{w}$와 $v = -\Delta_{-h}z$는 $\mathbf{H}^1_0(H)$의 원소이다. [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)와 (3), 곱과 변수변환의 (4)의 (ii)에 의해
$$
\begin{gathered}
\langle \Delta_hp, q \rangle = -\langle p, \Delta_{-h}q \rangle, \\
\mathsf{D}_i(\Delta_hy) = \Delta_h(\mathsf{D}_iy), \\
\Delta_h(\mathsf{M}_bp) = \mathsf{M}_{b \circ T}\Delta_hp + \mathsf{M}_{b'}p
\end{gathered}
$$
($p, q \in \mathbf{L}^2(H)$, $y \in \mathbf{H}^1(H)$, $b$는 유계인 연속함수, $b' = h^{-1}(b \circ T - b)$)이다. $B' = h^{-1}(B \circ T - B)$라 하고 $v$를 $(*)$에 넣으면
$$
\begin{aligned}
\langle v, \widetilde{g} \rangle &= \langle \mathsf{D}z, \Delta_h(\mathsf{M}_B\mathsf{D}\widetilde{w}) \rangle \\
&= \langle \mathsf{D}z, \mathsf{M}_{B \circ T}\mathsf{D}z \rangle \\
&\quad + \langle \mathsf{D}z, \mathsf{M}_{B'}\mathsf{D}\widetilde{w} \rangle
\end{aligned}
$$
이다. 오른쪽의 첫째 항은 $c\lVert \mathsf{D}z \rVert^2$ 이상이고, [[mean-value-theorem|평균값 정리]]에 의해 $B'$의 성분은 $M$ 이하이므로 둘째 항의 절댓값은 $nM\lVert \mathsf{D}z \rVert\lVert \mathsf{D}\widetilde{w} \rVert$ 이하이다. 차분몫과 안쪽 정칙성의 (1)에 의해 $\lVert v \rVert \le \lVert \mathsf{D}_jz \rVert \le \lVert \mathsf{D}z \rVert$이므로
$$
\begin{aligned}
&\lVert \Delta_h(\mathsf{D}\widetilde{w}) \rVert = \lVert \mathsf{D}z \rVert \\
&\quad \le \frac{1}{c}\bigl(\lVert g \rVert + nM\lVert \mathsf{D}w \rVert\bigr)
\end{aligned}
$$
이다. 오른쪽은 $h$에 상관없으므로 같은 항목의 (2)에 의해 모든 $i$에서 $\mathsf{D}_j\mathsf{D}_i\widetilde{w}$가 있고 그 노름은 오른쪽 이하이다. 약한 도함수의 (6)에 의해 $\mathsf{D}_i\mathsf{D}_j\widetilde{w}$도 있고 이것과 같다. $Q_s^+$에서 $\eta = 1$이므로, $(i, l) \ne (n, n)$인 모든 $i$, $l$에서 $\mathsf{D}_i\mathsf{D}_l(\operatorname{res}_{Q_s^+}u)$가 있고 그 노름은 $\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1}$의 상수배 이하이다. $n = 1$이면 나란한 방향이 없고 이 단계에서 할 일이 없다.

*수직 방향.* $u_s = \operatorname{res}_{Q_s^+}u$라 하자. $\xi = e_n$을 넣으면 $a_{nn} \ge c$이므로 $a_{nn}^{-1}$은 $C^1(\overline{Q_r^+})$의 원소이다.
$$
\begin{aligned}
R &= -\mathsf{M}_{a_{nn}^{-1}}\Bigl(\operatorname{res}_{Q_s^+}f \\
&\quad + \sum_{(i,l) \ne (n,n)}\mathsf{M}_{a_{il}}\mathsf{D}_i\mathsf{D}_lu_s \\
&\quad + \sum_{i,l}\mathsf{M}_{\partial_ia_{il}}\mathsf{D}_lu_s\Bigr)
\end{aligned}
$$
로 두면 앞 단계에 의해 $R \in \mathbf{L}^2(Q_s^+)$이다. $V$가 폐포가 $Q_s^+$에 포함되는 콤팩트 집합인 열린집합이라 하자. 차분몫과 안쪽 정칙성의 (3)에 의해 $\operatorname{res}_Vu \in \mathbf{H}^2(V)$이고 $V$에서 $-\sum_{i,l}\mathsf{D}_i(\mathsf{M}_{a_{il}}\mathsf{D}_l\operatorname{res}_Vu) = \operatorname{res}_Vf$이다. 곱의 미분으로 펼쳐 $\mathsf{D}_n\mathsf{D}_n\operatorname{res}_Vu$에 대하여 풀면 $\mathsf{D}_n(\operatorname{res}_V\mathsf{D}_nu_s) = \operatorname{res}_VR$이다. 이런 $V$의 합집합은 $Q_s^+$이므로 약한 도함수의 (5)의 (ii)에 의해 $\mathsf{D}_n\mathsf{D}_nu_s = R$이다. $\lVert R \rVert$도 $\lVert f \rVert + \lVert u \rVert_{\mathbf{H}^1}$의 상수배 이하이므로 (1)이 증명되었다.

**나란한 도함수도 바닥에서 0 이다.** 다음을 보인다. $0 < \rho$이고, $y \in \mathbf{H}^2(Q_\rho^+)$가 모든 $\chi \in C_c^\infty(Q_\rho)$에서 $\mathsf{M}_\chi y \in \mathbf{H}^1_0(Q_\rho^+)$이며 $j \le n - 1$이면, 모든 $\chi \in C_c^\infty(Q_\rho)$에서
$$
\mathsf{M}_\chi\mathsf{D}_jy \in \mathbf{H}^1_0(Q_\rho^+) \qquad (**)
$$
이다.

$p = \mathsf{M}_\chi y$이고 $\chi$가 콤팩트 집합 $K \subseteq Q_\rho$ 밖에서 $0$이라 하자. $p \in \mathbf{H}^1_0(Q_\rho^+) \cap \mathbf{H}^2(Q_\rho^+)$이다. $\widetilde{p} = \operatorname{ext}_Hp \in \mathbf{H}^1_0(H)$이고 $\mathsf{D}_i\widetilde{p} = \operatorname{ext}_H(\mathsf{D}_ip)$이다. $H$는 $Q_\rho^+$와 $H - K$의 합집합이고, $\mathsf{D}_i\widetilde{p}$는 앞의 것에서 $\mathsf{D}_ip$이고 뒤의 것에서 $0$이므로 약한 도함수의 (5)의 (ii)에 의해 $\mathsf{D}_j\mathsf{D}_i\widetilde{p} = \operatorname{ext}_H(\mathsf{D}_j\mathsf{D}_ip)$이다. 곧 $\widetilde{p} \in \mathbf{H}^2(H)$이고 $\mathsf{D}_j\widetilde{p} \in \mathbf{H}^1(H)$이다.

$y_0 \in \mathbf{L}^2(H)$이고 $\mathsf{D}_jy_0$이 있으면 모든 $q \in \mathbf{L}^2(H)$에서 $h \to 0$일 때 $\langle \Delta_hy_0, q \rangle \to \langle \mathsf{D}_jy_0, q \rangle$이다. 실제로 차분몫과 안쪽 정칙성의 (1)에 의해 $\lVert \Delta_hy_0 \rVert \le \lVert \mathsf{D}_jy_0 \rVert$이므로 조밀한 집합의 $q$에서 보이면 되고([[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)), $q = J_H\varphi$, $\varphi \in C_c^\infty(H)$이면 $\langle \Delta_hy_0, q \rangle = -\langle y_0, \Delta_{-h}q \rangle$이며 $\Delta_{-h}q$를 주는 함수는 하나의 콤팩트 집합 밖에서 $0$이면서 $\partial_j\varphi$로 고르게 수렴하므로 극한은 $-\langle y_0, J_H(\partial_j\varphi) \rangle = \langle \mathsf{D}_jy_0, q \rangle$이다.

$q \in \mathbf{H}^1(H)$가 $\mathbf{H}^1(H)$의 내적으로 $\mathbf{H}^1_0(H)$의 모든 원소와 직교한다고 하자. $\Delta_h\widetilde{p} \in \mathbf{H}^1_0(H)$이므로 $\langle \Delta_h\widetilde{p}, q \rangle_{\mathbf{H}^1} = 0$이다. 방금 보인 것을 $\widetilde{p}$와 모든 $\mathsf{D}_i\widetilde{p}$에 쓰면 $h \to 0$일 때 왼쪽은 $\langle \mathsf{D}_j\widetilde{p}, q \rangle_{\mathbf{H}^1}$로 수렴하므로 이 값은 $0$이다. [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (2)에 의해 $\mathsf{D}_j\widetilde{p} \in \mathbf{H}^1_0(H)$이다.

$K$의 둘레에서 $1$인 $\chi_1 \in C_c^\infty(Q_\rho)$을 잡는다. $\varphi \in C_c^\infty(H)$이면 $\chi_1\varphi$를 $Q_\rho^+$로 제한한 것은 $C_c^\infty(Q_\rho^+)$의 원소이고, $J_H\varphi$가 $\mathbf{H}^1(H)$에서 $\mathsf{D}_j\widetilde{p}$에 가까우면 이것이 주는 원소는 $\mathbf{H}^1(Q_\rho^+)$에서 $\mathsf{M}_{\chi_1}\mathsf{D}_jp = \mathsf{D}_jp$에 가깝다. 그러므로 $\mathsf{D}_jp \in \mathbf{H}^1_0(Q_\rho^+)$이다. $\mathsf{M}_\chi\mathsf{D}_jy = \mathsf{D}_jp - \mathsf{M}_{\partial_j\chi}y$이고 $\partial_j\chi \in C_c^\infty(Q_\rho)$이므로 $(**)$가 성립한다.

**2의 (i)의 증명.** 모든 $r$, $s$, $A$, $f$, $u$에 대한 주장을 $k$에 관한 귀납법으로 보인다. $k = 0$이면 (1)이다. $k$에서 성립한다고 하고 $f \in \mathbf{H}^{k+1}(Q_r^+)$라 하자. $s < \rho < r$인 $\rho$를 잡으면 귀납 가정에 의해 $u_1 = \operatorname{res}_{Q_\rho^+}u \in \mathbf{H}^{k+2}(Q_\rho^+)$이다. $f_1 = \operatorname{res}_{Q_\rho^+}f$로 쓴다. $C^\infty(\overline{Q_r^+})$의 원소와 그 모든 편도함수는 유계이므로, 더 높은 차수의 소볼레프 공간과 연속성의 (1)의 (iv)에 의해 이것을 곱해도 차수가 줄지 않는다.

$j \le n - 1$이라 하고 $y = \mathsf{D}_ju_1 \in \mathbf{H}^{k+1}(Q_\rho^+)$라 하자. $u_1$이 바닥에서 $0$이라는 조건을 $Q_\rho^+$에서 만족하는 것을 먼저 확인한다. $\chi \in C_c^\infty(Q_\rho)$이면 $\mathsf{M}_\chi u \in \mathbf{H}^1_0(Q_r^+)$이고, $\chi$가 $0$이 아닌 곳의 둘레에서 $1$인 $\chi_1 \in C_c^\infty(Q_\rho)$을 곱하는 앞의 방법으로 $\mathsf{M}_\chi u_1 \in \mathbf{H}^1_0(Q_\rho^+)$이다. 따라서 $(**)$에 의해 $y$도 $Q_\rho^+$의 바닥에서 $0$이다. $\varphi \in C_c^\infty(Q_\rho^+)$이고 $v = J\varphi$이면
$$
\begin{aligned}
&\langle \mathsf{D}v, \mathsf{M}_A\mathsf{D}y \rangle \\
&= \sum_{i,l}\langle \mathsf{D}_iv, \mathsf{D}_j(\mathsf{M}_{a_{il}}\mathsf{D}_lu_1) \rangle \\
&\quad - \sum_{i,l}\langle \mathsf{D}_iv, \mathsf{M}_{\partial_ja_{il}}\mathsf{D}_lu_1 \rangle \\
&= -\langle \mathsf{D}(\mathsf{D}_jv), \mathsf{M}_A\mathsf{D}u_1 \rangle \\
&\quad + \sum_{i,l}\langle v, \mathsf{D}_i(\mathsf{M}_{\partial_ja_{il}}\mathsf{D}_lu_1) \rangle
\end{aligned}
$$
이다. $\mathsf{D}_jv$는 $\partial_j\varphi \in C_c^\infty(Q_\rho^+)$가 주므로 마지막 줄 앞의 항은 $-\langle \mathsf{D}_jv, f_1 \rangle = \langle v, \mathsf{D}_jf_1 \rangle$이다. 그러므로 $y$는 오른쪽이
$$
f_2 = \mathsf{D}_jf_1 + \sum_{i,l}\mathsf{D}_i(\mathsf{M}_{\partial_ja_{il}}\mathsf{D}_lu_1)
$$
인 방정식을 $Q_\rho^+$에서 약한 꼴로 만족한다. $f_1 \in \mathbf{H}^{k+1}$, $\mathsf{D}_lu_1 \in \mathbf{H}^{k+1}$이므로 $f_2 \in \mathbf{H}^k(Q_\rho^+)$이다. $y$는 $r$ 대신 $\rho$에서 가정 (B)를 만족하므로 귀납 가정에 의해 $\mathsf{D}_ju_s \in \mathbf{H}^{k+2}(Q_s^+)$이다. 여기서 $u_s = \operatorname{res}_{Q_s^+}u$이다.

$(i, l) \ne (n, n)$이면 $\mathsf{D}_i\mathsf{D}_lu_s$는 $i$나 $l$이 $n - 1$ 이하이므로 어떤 $j \le n - 1$의 $\mathsf{D}_ju_s$의 도함수이고, 따라서 $\mathbf{H}^{k+1}(Q_s^+)$의 원소이다. (1)의 증명의 $R$의 식에서 $f \in \mathbf{H}^{k+1}$이고 $\mathsf{D}_lu_s \in \mathbf{H}^{k+1}(Q_s^+)$이므로 $\mathsf{D}_n\mathsf{D}_nu_s = R \in \mathbf{H}^{k+1}(Q_s^+)$이다. 그러므로 $u_s$의 모든 두 번째 도함수가 $\mathbf{H}^{k+1}(Q_s^+)$에 들고 $u_s \in \mathbf{H}^{k+3}(Q_s^+)$이다.

**3의 증명.** $m = n + k$라 하고 $Q_r^- = \{x \in Q_r : x_n < 0\}$이라 하자. $a = 1, \dots, m$에서 $\beta_a = -1/a$는 서로 다르므로 [[invertibility-of-vandermonde-matrix|방데르몽드 행렬의 가역성]]의 (2)에 의해
$$
\sum_{a=1}^{m}c_a\beta_a^l = 1 \quad (0 \le l \le m - 1)
$$
인 실수 $c_1, \dots, c_m$이 있다. $S_a(x) = (x', \beta_ax_n)$은 $Q_r^-$를 $Q_r^+$의 열린 부분집합으로 보내는 미분동형이고 $|\det DS_a| = 1/a$이다. $w \in \mathbf{L}^2(Q_r^+)$와 $0 \le l \le m$에 대하여, $S_a$로 당긴 것을 $S_a^*w \in \mathbf{L}^2(Q_r^-)$로 쓰고
$$
\begin{aligned}
&E_lw = \operatorname{ext}_{Q_r}w \\
&\quad + \operatorname{ext}_{Q_r}\Bigl(\sum_{a=1}^{m}c_a\beta_a^lS_a^*w\Bigr)
\end{aligned}
$$
로 둔다. $E_lw \in \mathbf{L}^2(Q_r)$이고 $\operatorname{res}_{Q_r^+}E_lw = w$이다. $w \in \mathbf{H}^1(Q_r^+)$이고 $0 \le l \le m - 1$이면
$$
\begin{aligned}
\mathsf{D}_i(E_lw) &= E_l(\mathsf{D}_iw) \quad (i \le n - 1), \\
\mathsf{D}_n(E_lw) &= E_{l+1}(\mathsf{D}_nw)
\end{aligned} \qquad (\dagger)
$$
라는 것을 보인다.

$\varphi \in C_c^\infty(Q_r)$라 하자. $y \in Q_r^+$에서 $ay_n < r$이면 $\varphi_a(y) = \varphi(y', -ay_n)$, 아니면 $\varphi_a(y) = 0$으로 둔다. $\varphi$는 $Q_r$에 포함되는 콤팩트 집합 밖에서 $0$이므로 $\varphi_a \in C^\infty(\overline{Q_r^+})$이고 $\varphi_a$는 $Q_r^+$의 윗면과 옆면 가까이에서 $0$이다. 𝐋² 에서의 변수변환의 (2)의 (i)에 의해 모든 $p \in \mathbf{L}^2(Q_r^+)$에서
$$
\begin{aligned}
&\langle S_a^*p, J\varphi \rangle_{Q_r^-} = a\langle p, J\varphi_a \rangle, \\
&\langle S_a^*p, J(\partial_i\varphi) \rangle_{Q_r^-} = a\langle p, J(\partial_i\varphi_a) \rangle, \\
&\langle S_a^*p, J(\partial_n\varphi) \rangle_{Q_r^-} = -\langle p, J(\partial_n\varphi_a) \rangle
\end{aligned}
$$
이다($i \le n - 1$). $\gamma_a = c_a\beta_a^l$로 쓰면 $\gamma_1 + \cdots + \gamma_m = 1$이다.

$i = n$일 때 $\zeta = \varphi - \sum_a\gamma_a\varphi_a$라 하면 $\langle E_lw, J(\partial_n\varphi) \rangle = \langle w, J(\partial_n\zeta) \rangle$이다. $\zeta \in C^\infty(\overline{Q_r^+})$이고, 바닥에서는 $\varphi_a = \varphi$이고 $\gamma_a$의 합이 $1$이므로 $\zeta = 0$이며, 윗면과 옆면에서도 $0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $J\zeta \in \mathbf{H}^1_0(Q_r^+)$이므로 공간 𝐇¹₀(Ω)의 (5)에 의해
$$
\begin{aligned}
\langle w, J(\partial_n\zeta) \rangle &= -\langle \mathsf{D}_nw, J\zeta \rangle \\
&= -\langle \mathsf{D}_nw, J\varphi \rangle \\
&\quad + \sum_a\frac{\gamma_a}{a}\langle S_a^*\mathsf{D}_nw, J\varphi \rangle_{Q_r^-}
\end{aligned}
$$
이다. $-\gamma_a/a = c_a\beta_a^{l+1}$이므로 오른쪽은 $-\langle E_{l+1}(\mathsf{D}_nw), J\varphi \rangle$이다.

$i \le n - 1$일 때 $\theta = \varphi + \sum_aa\gamma_a\varphi_a$라 하면 $\langle E_lw, J(\partial_i\varphi) \rangle = \langle w, J(\partial_i\theta) \rangle$이다. $\theta$는 바닥에서 $0$이 아닐 수 있다. $t \le \frac12$에서 $0$이고 $t \ge 1$에서 $1$인 이음 함수 $\sigma$와 작은 $\varepsilon > 0$으로 $\theta_\varepsilon(x) = \sigma(x_n/\varepsilon)\theta(x)$라 하면 $\theta_\varepsilon \in C_c^\infty(Q_r^+)$이고 $\partial_i\theta_\varepsilon = \sigma(x_n/\varepsilon)\partial_i\theta$이므로 $\langle w, J(\partial_i\theta_\varepsilon) \rangle = -\langle \mathsf{D}_iw, J\theta_\varepsilon \rangle$이다. $\varepsilon \to 0$일 때 $\theta_\varepsilon$과 $\partial_i\theta_\varepsilon$은 두께가 $\varepsilon$인 층 밖에서 $\theta$, $\partial_i\theta$와 같고 유계이므로 $\mathbf{L}^2(Q_r^+)$에서 이들로 수렴한다. 따라서 $\langle w, J(\partial_i\theta) \rangle = -\langle \mathsf{D}_iw, J\theta \rangle = -\langle E_l(\mathsf{D}_iw), J\varphi \rangle$이다. 약한 도함수의 (2)에 의해 $(\dagger)$가 성립한다.

이제 $w \in \mathbf{H}^m(Q_r^+)$라 하자. $(\dagger)$를 되풀이하면, 길이가 $m$ 이하인 번호 열 $\alpha$에 $n$이 $l$번 나올 때 $\mathsf{D}_\alpha(E_0w) = E_l(\mathsf{D}_\alpha w)$가 있다. 마지막으로 미분하기 전까지 $n$은 $m - 1$번 이하로 나오므로 $(\dagger)$를 쓸 수 있다. 그러므로 $E_0w \in \mathbf{H}^{n+k}(Q_r)$이고, 더 높은 차수의 소볼레프 공간과 연속성의 (3)에 의해 $E_0w = J_{Q_r}F$인 $k$번 연속미분가능한 $F : Q_r \to \mathbb{R}$가 있다. $\overline{Q_s^+}$는 $Q_r$에 포함되는 콤팩트 집합이므로 $F$를 $\overline{Q_s^+}$로 제한한 $U$는 $C^k(\overline{Q_s^+})$의 원소이고 $\operatorname{res}_{Q_s^+}w = J_{Q_s^+}U$이다. 연속함수는 자기가 주는 원소로 정해지므로 $U$는 하나뿐이다.

**2의 (ii)의 증명.** $f_0$의 모든 편도함수가 유계이므로 $f$는 모든 $k$에서 $\mathbf{H}^k(Q_r^+)$의 원소이다. $s < \rho < r$인 $\rho$를 잡으면 (i)에 의해 $\operatorname{res}_{Q_\rho^+}u$는 모든 $k$에서 $\mathbf{H}^k(Q_\rho^+)$의 원소이다. (3)을 $r$ 대신 $\rho$로 쓰면 $k$마다 $\operatorname{res}_{Q_s^+}u$를 주는 $U_k \in C^k(\overline{Q_s^+})$가 하나씩 있다. 유일성에 의해 $U_k$는 모두 $U_0$과 같으므로 $U_0 \in C^\infty(\overline{Q_s^+})$이다.
:::

## 예시와 반례

:::example[한 번 뒤집는 연장과 두 번 뒤집는 연장]
$n = 1$이고 $w(x) = x$($x > 0$)라 합니다. $m = 1$이면 $c_1 = 1$이고 $x < 0$에서 $w(-x) = -x$로 늘이는 것이므로 결과는 $|x|$입니다. 이것은 $\mathbf{H}^1$의 원소를 주지만 도함수가 $0$에서 뛰므로 $\mathbf{H}^2$의 원소는 아닙니다. $m = 2$이면
$$
c_1 + c_2 = 1, \qquad -c_1 - \frac{c_2}{2} = 1
$$
에서 $c_1 = -3$, $c_2 = 4$이고, $x < 0$에서 $-3w(-x) + 4w(-x/2) = 3x - 2x = x$입니다. 꺾이지 않고 이어집니다. 같은 계수로 $w(x) = x^2$을 늘이면 $x < 0$에서 $-3x^2 + x^2 = -2x^2$이고, 값과 첫 도함수는 이어지지만 두 번째 도함수는 $2$에서 $-4$로 뜁니다. $\mathbf{H}^2$의 원소로는 이것으로 충분합니다.
:::

:::example[수직 방향의 도함수를 방정식에서 꺼내기]
평면의 $Q_1^+$에서 $u(x) = x_2(1 + x_1^2)$은 바닥에서 $0$이고 $f = -\operatorname{lap} u = -2x_2$입니다. $\mathsf{D}_1u$를 주는 $2x_1x_2$는 다시 바닥에서 $0$이고 $-\operatorname{lap}(2x_1x_2) = 0 = \partial_1f$를 만족합니다. $\mathsf{D}_2u$를 주는 $1 + x_1^2$은 바닥에서 $0$이 아닙니다. 그래서 $\mathsf{D}_2u$에는 귀납 가정을 쓸 수 없고, $\partial_2\partial_2u = -f - \partial_1\partial_1u = 2x_2 - 2x_2 = 0$처럼 방정식을 씁니다.
:::

:::counterexample[바닥에서 0 이라는 조건을 빼면]
평면의 $Q_1^+$에서 $x = (\rho\cos\theta, \rho\sin\theta)$, $0 < \theta < \pi$로 쓰고 $u(x) = \rho^{1/2}\cos\frac{\theta}{2}$라 합니다. $u$는 조화함수이고 기울기의 길이의 제곱이 $\frac{1}{4\rho}$이므로 $\mathbf{H}^1(Q_1^+)$의 원소를 주며 $f = 0$인 방정식을 만족합니다. 바닥의 $x_1 > 0$인 쪽에서 $u = \rho^{1/2}$이므로 바닥에서 $0$이 아닙니다. 두 번째 도함수의 제곱의 합은 $\rho^{-3}$의 상수배이고, 이것은 $0$의 둘레에서 적분이 유한하지 않습니다. 그러므로 모든 $s$에서 $\mathbf{H}^2(Q_s^+)$에 들지 않습니다.
:::

## 확인 질문

:::check[수직 방향의 차분몫을 시험 원소로 쓰면 어디서 막히는가?]
$\mathbf{H}^1_0(H)$의 원소를 위로 $h$만큼 옮긴 자리의 값으로 바꾸면 바닥에서의 값은 높이 $h$에서의 값이 되어 $0$이 아닐 수 있습니다. 그러면 $\Delta_{h,n}\widetilde{w}$는 $\mathbf{H}^1_0(H)$의 원소가 아니고 $(*)$에 넣을 수 없습니다. 방정식의 식은 바닥에서 $0$인 $v$에서만 성립합니다.
:::

:::check[(2)의 (i)에서 f 가 𝐇ᵏ 이면 u 가 𝐇ᵏ⁺² 라는 것은 옆면까지 성립하는가?]
성립한다고 말하지 않습니다. 결론은 $s < r$인 $Q_s^+$에서의 것입니다. 옆면과 윗면에서 $u$에 관한 가정이 없으므로 거기서는 $u$가 얼마든지 나쁠 수 있습니다. 바닥에 닿은 부분은 포함되고 나머지 면에서는 떨어져 있다는 것이 안쪽 정칙성과의 차이입니다.
:::
