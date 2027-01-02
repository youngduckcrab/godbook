---
title: 벡터장의 흐름
title_en: "Flows of Vector Fields"
aliases: ["추상 다양체 위의 흐름", "완비 벡터장", "최대 적분곡선의 존재", "고른 시간 보조정리", "flow of a vector field", "complete vector field", "uniform time lemma", "one-parameter group of diffeomorphisms"]
kind: theorem
field: differential-geometry
msc: ["58A05", "37C10"]
level: grad
summary: "다양체 위의 매끄러운 벡터장마다 최대 적분곡선이 하나뿐이고, 그것을 모은 흐름의 정의역이 열려 있으며 흐름이 매끄럽다는 것을 증명한다. 유한한 시각에 끝나는 적분곡선은 콤팩트 집합을 벗어난다는 것, 완비의 판정, 관련된 벡터장의 흐름을 얻는다."
requires: [vector-field-as-derivation, flow-on-a-manifold, whitney-embedding-theorem, embedded-and-abstract-manifolds-agree, differential-and-curves, submanifold-of-an-abstract-manifold, smooth-map-between-abstract-manifolds, group-action, compact-space, abstract-smooth-manifold]
proof: full
sources:
  - ref: seri-analysis-on-manifolds
    loc: "Flows and integral curves, 4-vectorfields.tex:388–628; Infinitesimal generators, 4-vectorfields.tex:630–752"
    checked: original
    note: "적분곡선 409행, 국소 해의 정리 495–502행, 최대 해 563–612행, 모든 점에서 같은 시간만큼 정의되면 완비라는 보조정리와 증명 707–728행, 콤팩트한 받침 730–739행, 콤팩트 집합을 벗어난다는 것 748–752행이다. 예시 '회전과 늘이기'의 두 흐름은 661–668행에, 반례 '완비가 아닌 벡터장'의 t² d/dt 는 528–537행에 있다. 출처는 차트에서 상미분방정식의 정리를 쓰고, 이 항목은 유클리드 공간에 매장해 그 안의 다양체의 흐름을 옮긴다."
  - ref: chua-differential-geometry
    loc: "Flows, dg.tex:1022–1237"
    checked: original
    note: "흐름의 정의역이 열려 있다는 것과 고정한 시각의 사상이 미분동형이라는 것이 1202–1220행의 정리이고 상미분방정식의 정리를 근거로 든다. 콤팩트하면 완비라는 것은 1225–1237행이다. 회전의 흐름은 1032–1067행, t² d/dt 는 1070–1088행의 예이다. 1148–1165행은 평면에서 원점을 빼서 완비가 아니게 된 예이고, 반례 '완비가 아닌 벡터장'의 끝에서 직선의 한 점을 뺀 것과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
벡터장, $F$-관련, 받침은 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고, 곡선과 속도는 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 것이다. $M$은 $m$차원 다양체이고 $X \in \mathfrak{X}(M)$이다. 열린구간은 공집합이 아니고 유계가 아니어도 된다.

**적분곡선.** $I$가 열린구간이고 매끄러운 곡선 $c : I \to M$이 모든 $t \in I$에서 $c'(t) = X_{c(t)}$를 만족하면 $c$를 $X$의 **적분곡선**이라 한다.

다음이 성립한다.

1. (최대 적분곡선) $p \in M$마다 $0$을 품는 열린구간 $J_p$와 $\theta_p(0) = p$인 적분곡선 $\theta_p : J_p \to M$이 꼭 하나 있어 다음을 만족한다. $c : I \to M$이 $X$의 적분곡선이고 $c(t_1) = p$이면, 모든 $t \in I$에서 $t - t_1 \in J_p$이고 $c(t) = \theta_p(t - t_1)$이다. 특히 한 시각에서 같은 두 적분곡선은 정의역의 교집합에서 같다. $X_p = 0$이면 $J_p = \mathbb{R}$이고 $\theta_p$는 상수이다.
2. (흐름) $\mathcal{D} = \{(t, p) \in \mathbb{R} \times M : t \in J_p\}$는 $\mathbb{R} \times M$의 열린집합이고, $(t, p)$를 $\theta_t(p) = \theta_p(t)$로 보내는 $\theta : \mathcal{D} \to M$은 매끄럽다. $\theta$를 $X$의 **흐름**(flow)이라 한다. $f \in C^\infty(M)$이면 $\frac{d}{dt}f(\theta_t(p)) = (Xf)(\theta_t(p))$이다.
3. (고정한 시각) $s \in J_p$이면 $J_{\theta_s(p)} = \{t : s + t \in J_p\}$이고 그런 $t$에서 $\theta_t(\theta_s(p)) = \theta_{s+t}(p)$이다. $M_t = \{p \in M : t \in J_p\}$는 열린집합이고 $\theta_t : M_t \to M_{-t}$는 미분동형이며 역은 $\theta_{-t}$이다. $p \in M_t$이면 $d_p\theta_t(X_p) = X_{\theta_t(p)}$이다. 실수 $\alpha$에 대하여 $\alpha X$의 $p$에서의 최대 적분곡선은 $\{t : \alpha t \in J_p\}$에서 정의되고 값은 $\theta_{\alpha t}(p)$이다.
4. (끝나면 벗어난다) $C \subseteq M$이 콤팩트하다고 하자. $J_p$가 위로 유계이면 $t_1 \in J_p$가 있어, $t_1 < t$인 모든 $t \in J_p$에서 $\theta_t(p) \notin C$이다. $J_p$가 아래로 유계이면 $t_1 \in J_p$가 있어, $t < t_1$인 모든 $t \in J_p$에서 $\theta_t(p) \notin C$이다.
5. (완비) 모든 $p \in M$에서 $J_p = \mathbb{R}$일 때 $X$를 **완비**(complete)라 한다. 이때 $(t, p)$를 $\theta_t(p)$로 보내는 것은 덧셈군 $\mathbb{R}$의 매끄러운 [[group-action|작용]]이고 모든 $\theta_t : M \to M$은 미분동형이다. 다음 가운데 하나가 성립하면 $X$는 완비이다.
   - (i) $\operatorname{supp} X$가 콤팩트하다. 특히 $M$이 콤팩트하다.
   - (ii) $\varepsilon > 0$이 있어 모든 $p \in M$에서 $(-\varepsilon, \varepsilon) \subseteq J_p$이다.
6. (관련된 벡터장) $F : M \to N$이 매끄럽고 $X$와 $Y \in \mathfrak{X}(N)$이 $F$-관련이라 하자. $Y$의 것을 $J'_q$, $\theta'_t$로 쓰면 모든 $p \in M$에서 $J_p \subseteq J'_{F(p)}$이고, 모든 $t \in J_p$에서
   $$
   F(\theta_t(p)) = \theta'_t(F(p))
   $$
   이다. $F$가 미분동형이면 $J_p = J'_{F(p)}$이다.
7. (접하는 부분다양체) $S \subseteq M$이 닫힌 [[submanifold-of-an-abstract-manifold|부분다양체]]이고 모든 $p \in S$에서 $X_p \in T_pS$이면, 모든 $p \in S$와 $t \in J_p$에서 $\theta_t(p) \in S$이다.
:::

:::english
Let $X$ be a smooth vector field on $M$. An **integral curve** is a smooth curve $c$ on an open interval with $c'(t) = X_{c(t)}$.

1. (Maximal integral curves) For each $p$ there is exactly one integral curve $\theta_p : J_p \to M$ with $\theta_p(0) = p$ of which, up to translation of time, every integral curve through $p$ is a restriction.
2. (Flow) $\mathcal{D} = \{(t, p) : t \in J_p\}$ is open in $\mathbb{R} \times M$ and the **flow** $\theta(t, p) = \theta_t(p) = \theta_p(t)$ is smooth; $\frac{d}{dt}f(\theta_t(p)) = (Xf)(\theta_t(p))$.
3. (Fixed times) $\theta_t(\theta_s(p)) = \theta_{s+t}(p)$ with equality of domains. $\theta_t$ is a diffeomorphism from the open set $M_t = \{p : t \in J_p\}$ onto $M_{-t}$ with inverse $\theta_{-t}$, and it maps $X_p$ to $X_{\theta_t(p)}$. Scaling $X$ by $\alpha$ rescales time.
4. (Escape) If $J_p$ is bounded above, $\theta_t(p)$ leaves every compact set for good as $t$ increases; likewise below.
5. (Completeness) $X$ is **complete** if $J_p = \mathbb{R}$ for all $p$; then $\theta$ is a smooth action of $\mathbb{R}$. This holds if $\operatorname{supp} X$ is compact, or if some $\varepsilon > 0$ has $(-\varepsilon, \varepsilon) \subseteq J_p$ for all $p$.
6. (Related fields) If $X$ and $Y$ are $F$-related, then $J_p \subseteq J'_{F(p)}$ and $F(\theta_t(p)) = \theta'_t(F(p))$.
7. (Tangent submanifolds) If $X$ is tangent to a closed submanifold $S$, its integral curves starting in $S$ stay in $S$.
:::

## 직관

벡터장을 강물의 속도라고 하면 적분곡선은 떠내려가는 나뭇잎의 길이고, 흐름은 모든 점에서 동시에 띄운 나뭇잎의 움직임입니다. $\mathbb{R}^N$ 안의 다양체에서 이 사실들을 [[flow-on-a-manifold|접벡터장의 적분곡선과 흐름]]으로 증명했습니다. 추상 다양체도 유클리드 공간에 닫힌 부분다양체로 들어가므로 같은 사실을 옮겨 올 수 있습니다. 여기서 더하는 것은 같은 시간만큼씩 늘 더 갈 수 있으면 영원히 갈 수 있다는 완비의 판정, 사상으로 이어진 벡터장의 흐름, 접하는 닫힌 부분다양체를 벗어나지 않는다는 것입니다.

유한한 시각에 적분곡선이 끝나는 길은 하나뿐입니다. 다양체 밖으로, 곧 모든 콤팩트 집합 밖으로 나가 버리는 것입니다. 그래서 나갈 곳이 없는 콤팩트한 다양체에서는 모든 벡터장이 완비입니다.

## 증명

:::idea
매장 $F : M \to \mathbb{R}^N$으로 $X$를 $F(M)$ 위의 접벡터장으로 옮기고 거기서 아는 것을 되돌려 온다. 나머지는 최대 적분곡선의 유일성에서 나온다.
:::

:::hint
(5)의 (ii)에서 $J_p$의 상한이 $\beta$이면, 시각 $\beta - \varepsilon/2$의 점에서 다시 $\varepsilon$만큼 가 보라.
:::

:::proof
**(1)–(4)의 옮기기.** $M = \emptyset$이면 말할 것이 없다. $m = 0$이면 $X = 0$이고, 모든 곡선의 속도가 $0$이므로 사상의 미분과 곡선의 속도의 (5)에 의해 적분곡선은 상수이다. $J_p = \mathbb{R}$, $\theta_t(p) = p$이고 (1)–(4)가 성립한다. $m \ge 1$이라 하자. [[whitney-embedding-theorem|휘트니의 매장 정리]]의 (4)에 의해 매장 $F : M \to \mathbb{R}^N$이 있고, [[embedded-and-abstract-manifolds-agree|ℝᴺ 안의 다양체와의 일치]]의 (6)에 의해 $Q = F(M)$은 $\mathbb{R}^N$ 안의 다양체이며 $F : M \to Q$는 미분동형이다. $Y(F(p)) = d_pF(X_p) \in \mathbb{R}^N$으로 정한 $Y : Q \to \mathbb{R}^N$은 일치의 (5)의 (ii)에 의해 $Q$ 위의 매끄러운 접벡터장이다. $c : I \to M$이 매끄러우면 $(F \circ c)'(t) = d_{c(t)}F(c'(t))$이고 $d_{c(t)}F$는 단사이므로, $c$가 $X$의 적분곡선인 것은 정확히 $F \circ c$가 접벡터장의 적분곡선과 흐름의 뜻으로 $Y$의 적분곡선일 때이다. 그 항목의 (3)에 의해 그쪽의 적분곡선은 모두 매끄럽다.

(1)은 그 항목의 (2), (3)을 $F^{-1}$로 옮긴 것이다. (2)의 앞부분은 (5)를 옮긴 것이다. $(t, p)$를 $te_1 \frown F(p)$로 보내는 것이 $\mathbb{R} \times M$에서 $\mathbb{R}^1 \frown Q$로 가는 미분동형이기 때문이다. 식은 속도의 정의이다. (3)의 등식과 미분동형은 (4)와 (6), 여기의 (4)는 그 항목의 (7)을 옮긴 것이다. $\alpha = 0$일 때의 (3)의 마지막 문장은 상수 곡선이다. $d_p\theta_t(X_p)$는 곡선 $s \to \theta_t(\theta_s(p)) = \theta_s(\theta_t(p))$의 $0$에서의 속도이므로 $X_{\theta_t(p)}$이다.

**(5).** 작용이라는 것은 (3)이다. (ii)를 가정하고 $J_p$가 위로 유계라 하자. $\beta = \sup J_p$이고 $s = \max\{0, \beta - \varepsilon/2\} \in J_p$이면 (3)에 의해 $s + t \in J_p$가 모든 $|t| < \varepsilon$에서 성립하므로 $\beta \in J_p$인데, $J_p$는 열려 있으므로 어긋난다. 아래로 유계일 때는 $-X$에 이것을 쓴다. (i) $K = \operatorname{supp} X$라 하자. 어떤 $t_1 \in J_p$에서 $\theta_{t_1}(p) \notin K$이면 그 점에서 $X$가 $0$이므로 (1)에 의해 $\theta_p$는 상수이고 $J_p = \mathbb{R}$이다. 그렇지 않으면 $\theta_p$는 콤팩트 집합 $K$에 머물므로 (4)에 의해 $J_p$는 위로도 아래로도 유계가 아니다.

**(6).** $t \in J_p$에서 $c(t) = F(\theta_t(p))$의 속도는 $d_{\theta_t(p)}F(X_{\theta_t(p)}) = Y_{c(t)}$이다. 따라서 $c$는 $c(0) = F(p)$인 $Y$의 적분곡선이고 (1)에 의해 결론이 나온다. $F$가 미분동형이면 $F^{-1}$에도 쓴다.

**(7).** $X|_S$는 도함수로 본 벡터장과 리 괄호의 (4)의 (iii)의 것이고 포함사상에 대해 $X$와 관련된다. $p \in S$에서의 그 최대 구간을 $J^S_p$라 하면 (6)에 의해 $J^S_p \subseteq J_p$이고 그 위에서 $\theta_t(p) \in S$이다. $J^S_p \ne J_p$라 하자. $b \in J_p$이고 $b \notin J^S_p$인 $b$가 있고, $b > 0$이라 해도 된다($b < 0$이면 $-X$를 본다). 그러면 $J^S_p$는 위로 유계이고, $0 \le t$인 $t \in J^S_p$에서 $\theta_t(p)$는 $C = S \cap \{\theta_s(p) : 0 \le s \le b\}$에 든다. $S$가 닫혀 있으므로 $C$는 $S$의 콤팩트 부분집합이고, 이것은 $S$와 $X|_S$에 쓴 (4)에 어긋난다.
:::

## 예시와 반례

:::example[회전과 늘이기]
$\mathbb{R}^2$에서 $R = x_1\frac{\partial}{\partial x_2} - x_2\frac{\partial}{\partial x_1}$의 흐름은 각 $t$만큼의 회전이고, $E = x_1\frac{\partial}{\partial x_1} + x_2\frac{\partial}{\partial x_2}$의 흐름은 $\theta_t(x) = e^tx$입니다. 둘 다 완비입니다. $R$는 원점이 중심인 원에 접하므로 (7)대로 적분곡선이 원을 벗어나지 않습니다.
:::

:::counterexample[완비가 아닌 벡터장]
$\mathbb{R}$에서 $X = t^2\frac{d}{dt}$의 적분곡선은 $\theta_s(a) = \dfrac{a}{1 - sa}$입니다. $a > 0$이면 $J_a = (-\infty, 1/a)$이므로 $a$가 클수록 빨리 끝납니다. $\mathcal{D} = \{(s, a) : sa < 1\}$은 열린집합이지만 $\mathbb{R} \times \mathbb{R}$ 전체가 아니고, 모든 점에서 통하는 $\varepsilon$도 없습니다. 점을 빼도 완비가 깨집니다. $\mathbb{R} - \{0\}$ 위의 $\frac{d}{dt}$는 $0$을 지나갈 수 없습니다.
:::

:::counterexample[완비인 두 벡터장의 합]
$\mathbb{R}^2$에서 $X = x_2^2\frac{\partial}{\partial x_1}$과 $Y = x_1^2\frac{\partial}{\partial x_2}$는 각각 한 좌표를 그대로 두고 다른 좌표를 일정한 속도로 움직이므로 완비입니다. 그러나 $X + Y$는 직선 $x_1 = x_2$에 접하고 그 위에서 $u' = u^2$이므로 완비가 아닙니다.
:::

## 확인 질문

:::check[(7)에서 $S$가 닫혀 있다는 조건을 빼면 어떻게 되는가?]
거짓이 됩니다. $\mathbb{R}$ 위의 $\frac{d}{dt}$와 열린구간 $S = (0, 1)$을 보면 $X$는 $S$에 접하지만 적분곡선은 유한한 시각에 $S$를 떠납니다.
:::

:::check[$X$가 완비이고 $f \in C^\infty(M)$이 모든 점에서 $0 \le f \le 1$이면 $fX$는 완비인가?]
완비입니다. $fX$의 적분곡선은 $X$의 적분곡선을 느리게 가는 것입니다. $p$에서의 $X$의 최대 적분곡선을 $\theta_p$라 하고 $r' = f(\theta_p(r))$, $r(0) = 0$을 풀면 $\theta_p(r(t))$가 $fX$의 적분곡선입니다. $0 \le r' \le 1$이므로 $r$는 유한한 시각에 유계인 구간을 벗어나지 못하고, $\mathbb{R}$ 위의 벡터장 $f(\theta_p(r))\frac{d}{dr}$에 (4)를 쓰면 모든 $t$에서 정의됩니다.
:::
