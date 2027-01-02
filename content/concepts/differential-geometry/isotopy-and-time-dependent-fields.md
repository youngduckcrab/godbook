---
title: 시간에 따르는 벡터장과 등위이동
title_en: "Time-Dependent Vector Fields and Isotopies"
aliases: ["시간에 따르는 벡터장", "시간에 따르는 흐름", "등위이동", "다양체의 미분동형의 등위이동", "time-dependent vector field", "isotopy", "diffeotopy", "ambient isotopy", "homogeneity of connected manifolds"]
kind: theorem
field: differential-geometry
msc: ["58A05", "57R52", "37C10"]
level: grad
summary: "시각에 따라 바뀌는 벡터장의 해가 시작 시각과 시작점에 매끄럽게 달려 있음을, 시간을 좌표로 더한 다양체의 흐름으로 증명한다. 콤팩트 집합 밖에서 0 인 경우 모든 시각에서 미분동형을 얻고, 미분동형의 매끄러운 족이 모두 이렇게 나오며, 연결인 다양체의 점을 다른 점으로 옮길 수 있음을 보인다."
requires: [flow-on-an-abstract-manifold, vector-field-as-derivation, tangent-bundle-of-an-abstract-manifold, differential-and-curves, smooth-map-between-abstract-manifolds, abstract-smooth-manifold, connected-space, homogeneity-of-manifolds, compact-space]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "2.5, Theorem 2.14, p. 51; 7.1, p. 139–140"
    checked: original
    note: "출처는 시각의 구간이 [0, 1]인 미분동형의 족을 diffeotopy 또는 ambient isotopy 라 하고, N × [0, 1] 위의 벡터장의 흐름으로 바꾸어 본다. (4)는 이 대응을 열린구간에서 말한 것이다. (5)는 Theorem 2.14 이고 시각의 구간을 실수 전체로 한다."
  - ref: cannas-symplectic-geometry
    loc: "1.4, p. 11"
    checked: original
    note: "등위이동에서 시간에 따르는 벡터장을 얻는 식과, 콤팩트한 다양체에서 거꾸로 적분해 등위이동을 얻는 것을 모저의 방법에 쓰는 자리이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
벡터장은 [[vector-field-as-derivation|도함수로 본 벡터장과 리 괄호]]의 것이고 흐름과 완비는 [[flow-on-an-abstract-manifold|벡터장의 흐름]]의 것이다. $M$은 $m$차원 다양체이고 $I \subseteq \mathbb{R}$는 공집합이 아닌 열린구간이다. $T_{(t,p)}(I \times M)$을 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (6)으로 $\mathbb{R} \times T_pM$과 같은 것으로 본다.

**시간에 따르는 벡터장.** 매끄러운 사상 $X : I \times M \to TM$이 모든 $(t, p)$에서 $p$에서의 접벡터 $X_t(p) \in T_pM$을 줄 때, $X = (X_t)_{t \in I}$를 $I$에서 정의된 **시간에 따르는 벡터장**(time-dependent vector field)이라 한다. 각 $X_t$는 $\mathfrak{X}(M)$에 든다. 열린구간 $I' \subseteq I$와 매끄러운 $c : I' \to M$이 모든 $t \in I'$에서
$$
c'(t) = X_t(c(t))
$$
를 만족하면 $c$를 $X$의 **해**라 한다.

**등위이동.** $0 \in I$이고 $\Phi : I \times M \to M$이 매끄러우며 $\varphi_t(p) = \Phi(t, p)$로 쓸 때 모든 $\varphi_t : M \to M$이 미분동형이고 $\varphi_0$이 항등사상이면, $(\varphi_t)_{t \in I}$를 $M$의 **등위이동**(isotopy)이라 한다. 콤팩트 집합 $K \subseteq M$이 있어 모든 $t \in I$와 $p \in M - K$에서 $\varphi_t(p) = p$이면 받침이 콤팩트한 등위이동이라 한다.

$X$가 $I$에서 정의된 시간에 따르는 벡터장이라 하면 다음이 성립한다.

1. (최대 해) $(s, p) \in I \times M$마다 $s$를 품는 열린구간 $J_{s,p} \subseteq I$와 해 $c_{s,p} : J_{s,p} \to M$이 꼭 하나 있어 $c_{s,p}(s) = p$이고, $c(s) = p$인 모든 해 $c : I' \to M$은 $c_{s,p}$의 제한이다. $\varphi_{t,s}(p) = c_{s,p}(t)$로 쓰면 다음이 성립한다.
   - (i) $\mathcal{E} = \{(t, s, p) : t \in J_{s,p}\}$는 $I \times I \times M$의 열린집합이고, $(t, s, p)$를 $\varphi_{t,s}(p)$로 보내는 $\mathcal{E} \to M$은 매끄럽다.
   - (ii) $\varphi_{s,s}(p) = p$이고, $r \in J_{s,p}$이면 $J_{r,\varphi_{r,s}(p)} = J_{s,p}$이며 그 위의 $t$에서 $\varphi_{t,r}(\varphi_{r,s}(p)) = \varphi_{t,s}(p)$이다.
   - (iii) $M_{t,s} = \{p \in M : t \in J_{s,p}\}$는 열린집합이고 $\varphi_{t,s} : M_{t,s} \to M_{s,t}$는 미분동형이며 역은 $\varphi_{s,t}$이다.
   - (iv) $X_t = Y$가 $t$에 따르지 않고 $I = \mathbb{R}$이면 $\varphi_{t,s}$는 $Y$의 흐름의 $\theta_{t-s}$이다.
2. (끝나면 벗어난다) $C \subseteq M$이 콤팩트하다고 하자. $\beta = \sup J_{s,p}$가 $I$의 원소이면 $t_1 \in J_{s,p}$가 있어 $t_1 < t < \beta$인 모든 $t$에서 $\varphi_{t,s}(p) \notin C$이다. 하한이 $I$의 원소일 때도 같다.
3. (모든 시각에서 정의될 때) 모든 콤팩트한 구간 $[a, b] \subseteq I$에 대하여, $t \in [a, b]$이고 $p \in M - K$이면 $X_t(p) = 0$인 콤팩트 집합 $K = K_{a,b} \subseteq M$이 있다고 하자. $M$이 콤팩트하면 늘 그렇다. 그러면 모든 $(s, p)$에서 $J_{s,p} = I$이고 모든 $\varphi_{t,s} : M \to M$은 미분동형이다. $a < b$이고 $s, t \in [a, b]$이며 $p \in M - K_{a,b}$이면 $\varphi_{t,s}(p) = p$이다.
4. (등위이동과 벡터장) $0 \in I$라 하자. 모든 $(s, p)$에서 $J_{s,p} = I$이면 $(\varphi_{t,0})_{t \in I}$는 등위이동이다. 거꾸로 $(\varphi_t)_{t \in I}$가 $M$의 등위이동이면 $(t, p)$를 $\varphi_t^{-1}(p)$로 보내는 사상은 매끄럽고,
   $$
   \frac{d}{dt}\varphi_t(p) = X_t(\varphi_t(p))
   $$
   인 시간에 따르는 벡터장 $X$가 꼭 하나 있으며, 이 $X$에서 $J_{s,p} = I$이고 $\varphi_{t,s} = \varphi_t \circ \varphi_s^{-1}$이다.
5. (점 옮기기) $M$이 [[connected-space|연결공간]]이고 $p, q \in M$이면, $\varphi_1(p) = q$이고 받침이 콤팩트한 등위이동 $(\varphi_t)_{t \in \mathbb{R}}$가 있다.
:::

:::english
A **time-dependent vector field** on an open interval $I$ is a smooth map $X : I \times M \to TM$ with $X_t(p) \in T_pM$; a solution is a smooth curve with $c'(t) = X_t(c(t))$. If $0 \in I$, an **isotopy** of $M$ is a smooth $\Phi : I \times M \to M$ such that every $\varphi_t = \Phi(t, \cdot)$ is a diffeomorphism and $\varphi_0 = \mathrm{id}$.

1. (Maximal solutions) For each $(s, p)$ there is a unique maximal solution $t \to \varphi_{t,s}(p)$ with value $p$ at time $s$, defined on an open interval $J_{s,p} \subseteq I$. The set of admissible $(t, s, p)$ is open and $\varphi_{t,s}(p)$ is smooth in $(t, s, p)$; $\varphi_{t,r} \circ \varphi_{r,s} = \varphi_{t,s}$ with equality of domains; $\varphi_{t,s}$ is a diffeomorphism between open sets with inverse $\varphi_{s,t}$. For $X_t = Y$ constant in $t$ on $I = \mathbb{R}$, $\varphi_{t,s} = \theta_{t-s}$.
2. (Escape) If $J_{s,p}$ ends at a time belonging to $I$, the solution leaves every compact set.
3. (Global solutions) If for every compact $[a, b] \subseteq I$ there is a compact $K$ with $X_t = 0$ off $K$ for $t \in [a, b]$ (for example if $M$ is compact), then $J_{s,p} = I$ always, every $\varphi_{t,s}$ is a diffeomorphism of $M$, and it fixes $M - K$ pointwise for $s, t \in [a, b]$, $a < b$.
4. (Isotopies and fields) Globally defined solutions give the isotopy $\varphi_{t,0}$. Conversely every isotopy satisfies $\frac{d}{dt}\varphi_t(p) = X_t(\varphi_t(p))$ for a unique time-dependent field $X$, and $\varphi_{t,s} = \varphi_t \circ \varphi_s^{-1}$.
5. (Moving points) If $M$ is connected, any $p$ is carried to any $q$ at time $1$ by an isotopy over $\mathbb{R}$ with compact support.
:::

## 직관

강물의 속도가 시각에 따라 바뀌면 나뭇잎의 길은 어디에 띄웠는지뿐 아니라 언제 띄웠는지에도 달려 있습니다. 그래서 흐름의 $\theta_t$ 대신 시작 시각 $s$와 끝 시각 $t$를 둘 다 적은 $\varphi_{t,s}$가 나옵니다. 새로운 이론을 세울 필요는 없습니다. 시각을 좌표의 하나로 더해 $I \times M$에서 보면, 점 $(t, p)$는 시간 방향으로는 늘 속도 $1$로, 공간 방향으로는 $X_t(p)$로 움직입니다. 이것은 시각에 따르지 않는 벡터장이므로 [[flow-on-an-abstract-manifold|벡터장의 흐름]]을 그대로 쓸 수 있습니다.

미분동형 하나를 만드는 가장 쓸모 있는 방법이 이것입니다. 구하는 미분동형을 $\varphi_1$이라 하고 항등사상에서 출발하는 등위이동의 끝으로 생각한 다음, $\varphi_t$가 만족해야 할 조건을 시각으로 미분해 벡터장 $X_t$에 대한 식으로 바꿉니다. $X_t$는 대개 선형방정식의 풀이로 나오고, (3)이 그것을 미분동형으로 되돌려 줍니다.

$\mathbb{R}^N$ 안의 다양체에 대한 [[homogeneity-of-manifolds|연결 다양체의 동질성]]과 견주면, (5)는 시각이 $\mathbb{R}$ 전체에서 움직이는 판입니다.

## 증명

:::idea
$I \times M$ 위의 벡터장 $\hat X_{(t,p)} = (1, X_t(p))$의 흐름을 읽는다.
:::

:::hint
$\hat X$의 적분곡선의 첫째 성분은 무엇인가? 시작점이 $(s, p)$이면 시각 $\tau$에서의 첫째 성분은 $s + \tau$이다.
:::

:::hint
(4)에서 $(t, p) \to (t, \varphi_t(p))$의 미분이 단사임을 보여라.
:::

:::proof
$\hat X_{(t,p)} = (1, X_t(p))$로 정한 $\hat X$는 성분이 매끄러우므로 $I \times M$ 위의 매끄러운 벡터장이다. 그 흐름을 $\Theta$라 하자.

**(1).** $\hat c(\tau) = (a(\tau), b(\tau))$가 $\hat X$의 적분곡선인 것은 $a' = 1$이고 $b'(\tau) = X_{a(\tau)}(b(\tau))$라는 것과 같다. 따라서 $(s, p)$에서 출발한 $\hat X$의 적분곡선은 $\tau \to (s + \tau, c(s + \tau))$ 꼴이고, $c$는 $c(s) = p$인 $X$의 해이다. 이 대응에서 벡터장의 흐름의 (1)이 최대 해의 존재와 유일성을 주고, $(s, p)$의 최대 구간이 $J$이면 $J_{s,p} = \{s + \tau : \tau \in J\}$이며
$$
\Theta_\tau(s, p) = (s + \tau,\ \varphi_{s+\tau,s}(p))
$$
이다. (i) 흐름의 정의역이 열려 있고 $\Theta$가 매끄러우므로 $\tau = t - s$를 넣으면 된다. (ii) 벡터장의 흐름의 (3)의 첫 문장이다. (iii) $M_{t,s}$는 $\mathcal{E}$를 $t$, $s$를 고정해 자른 것이므로 열려 있고, 매끄러움은 (i), 역은 (ii)에서 나온다. (iv) 두 쪽이 같은 적분곡선이다.

**(2).** $J_{s,p}$의 상한 $\beta$가 $I$의 원소이면 $[s, \beta] \times C$는 $I \times M$의 콤팩트 집합이다. 벡터장의 흐름의 (4)에 의해 $\hat X$의 적분곡선은 어떤 시각 뒤로 이 집합에 들지 않는데, 첫째 성분은 늘 $[s, \beta]$에 들므로 둘째 성분이 $C$에 들지 않는다. 하한에서는 $[\inf J_{s,p}, s] \times C$를 쓴다.

**(3).** $J_{s,p} \ne I$라 하자. $J_{s,p}$의 상한 $\beta$나 하한이 $I$에 든다. 상한일 때만 적는다. 하한일 때도 구간을 뒤집으면 같다. $K = K_{s,\beta}$라 하자. $s < t_1 < \beta$이고 $p_1 = \varphi_{t_1,s}(p) \notin K$인 $t_1$이 있으면, 값이 $p_1$인 상수 곡선이 $(s, \beta)$에서 해이므로 (1)에 의해 $(s, \beta)$에서 $\varphi_{t,s}(p) = p_1$이다. 그런 $t_1$이 없으면 $(s, \beta)$에서 $\varphi_{t,s}(p) \in K$이다. 어느 쪽이든 (2)에 어긋난다. 따라서 $J_{s,p} = I$이고 (1)의 (iii)에서 $M_{t,s} = M$이다.

$a < b$이고 $p \notin K_{a,b}$라 하자. $a < s < b$이면 값이 $p$인 상수 곡선이 $(a, b)$에서 해이므로 $t \in (a, b)$에서 $\varphi_{t,s}(p) = p$이고, $t$에 대해 연속이므로 $t = a, b$에서도 그렇다. $\varphi_{t,s}(p)$는 $s$에 대해서도 연속이므로 $s = a, b$에서도 그렇다.

**(4).** 첫 문장은 (1)이다. $(\varphi_t)$가 등위이동이라 하고 $\Psi(t, p) = (t, \varphi_t(p))$라 하자. $\Psi : I \times M \to I \times M$은 매끄러운 전단사이고, 사상의 미분과 곡선의 속도의 (6)에 의해
$$
\begin{aligned}
&d_{(t,p)}\Psi(\tau, v) \\
&\quad = \Bigl(\tau,\ \tau\frac{d}{dt}\varphi_t(p) + d_p\varphi_t(v)\Bigr)
\end{aligned}
$$
이다. $d_p\varphi_t$가 동형사상이므로 이 선형사상은 단사이고 동형사상이다. 그 항목의 (4)에 의해 $\Psi$는 전단사인 국소 미분동형, 곧 미분동형이고, $\Psi^{-1}(t, p) = (t, \varphi_t^{-1}(p))$는 매끄럽다. 구하는 벡터장은 $X_t(q) = \frac{d}{dt}\varphi_t(p)$, $p = \varphi_t^{-1}(q)$일 수밖에 없다. 이것은 $\Psi$로 민 벡터장 $\Psi_*(1, 0)$의 둘째 성분이므로 매끄럽다. $t \to \varphi_t(\varphi_s^{-1}(p))$는 $I$ 전체에서 정의된 해이고 시각 $s$에서 $p$이므로 마지막 말이 나온다.

**(5).** 진술과 같은 등위이동이 있을 때 $p \sim q$라 하자. 상수인 등위이동, $(\psi_t \circ \varphi_t)$, $(\varphi_t^{-1})$을 쓰면 $\sim$는 동치관계이다. 마지막 것이 등위이동인 까닭은 (4)이다. 동치류가 열린집합임을 보이면 연결이므로 동치류는 하나이다. $p \in M$이고 $(U, x)$가 $p$를 품는 차트이며 중심 $x(p)$, 반지름 $r > 0$인 닫힌 공 $C(x(p), r)$가 $x(U)$에 포함된다고 하자. $q \in U$이고 $\lVert x(q) - x(p) \rVert < r$이면, $x$에 관한 성분이 상수 $w = x(q) - x(p)$인 $U$ 위의 벡터장을 콤팩트 집합 $x^{-1}(C(x(p), r))$에 대해 도함수로 본 벡터장과 리 괄호의 (5)로 넓혀, 받침이 콤팩트한 $Y \in \mathfrak{X}(M)$을 얻는다. $Y$는 완비이고 받침 밖의 점을 움직이지 않는다. $0 \le t \le 1$에서 $x^{-1}(x(p) + tw)$는 $Y$의 적분곡선의 일부이므로 $\theta_1(p) = q$이다. 곧 $p \sim q$이다. $m = 0$이면 $w = 0$이고 동치류는 한 점인 열린집합이다.
:::

## 예시와 반례

:::example[시작 시각이 중요한 해]
$\mathbb{R}$에서 $X_t = 2t\frac{d}{dx}$의 해는 $\varphi_{t,s}(x) = x + t^2 - s^2$입니다. $\varphi_{1,0}(x) = x + 1$이지만 $\varphi_{2,1}(x) = x + 3$이므로 걸린 시간 $t - s$만으로는 정해지지 않습니다. $\varphi_{2,1} \circ \varphi_{1,0} = \varphi_{2,0}$은 $x + 4$로 맞습니다.
:::

:::counterexample[각 시각의 받침만 콤팩트한 경우]
(3)의 조건은 각 $X_t$의 받침이 콤팩트하다는 것보다 강합니다. $f \in C^\infty(\mathbb{R})$가 $|u| \le 1$에서 $1$이고 $|u| \ge 2$에서 $0$이라 하고, $t < 1$이면
$$
X_t(x) = \frac{1}{(1-t)^2}\,f\Bigl(x - \frac{1}{1-t}\Bigr)\frac{d}{dx},
$$
$t \ge 1$이면 $X_t = 0$이라 합시다. 각 $X_t$의 받침은 콤팩트합니다. $t$가 $1$보다 작으면서 $1$에 가까우면 $\frac{1}{1-t}$이 크므로, $(1, x)$의 어떤 근방에서 $X = 0$이고 $X$는 $\mathbb{R} \times \mathbb{R}$에서 매끄럽습니다. 그러나 $c(t) = \frac{1}{1-t}$은 $c(0) = 1$인 해이고 시각 $1$에 끝납니다. 받침이 시각과 함께 멀리 달아나기 때문입니다.
:::

:::counterexample[연결이 아니면]
$M = \{0, 1\}$인 $0$차원 다양체에서 등위이동은 상수뿐입니다. $t \to \varphi_t(0)$이 연속이고 $\varphi_0(0) = 0$이기 때문입니다. 그래서 $0$을 $1$로 옮길 수 없습니다.
:::

## 확인 질문

:::check[등위이동 $(\varphi_t)_{t \in \mathbb{R}}$의 벡터장 $X_t$가 $t$에 따르지 않는 것은 언제인가?]
모든 $s$, $t$에서 $\varphi_{t+s} = \varphi_t \circ \varphi_s$일 때입니다. $X_t = Y$이면 (1)의 (iv)와 (4)에 의해 $\varphi_t = \theta_t$입니다. 거꾸로 이 식을 $t$로 $0$에서 미분하면 $X_s(\varphi_s(p)) = X_0(\varphi_s(p))$이고 $\varphi_s$는 전사입니다.
:::

:::check[$M$이 콤팩트하고 $I$가 $[0, 1]$을 포함하면 $I$에서 정의된 시간에 따르는 벡터장에서 무엇을 얻는가?]
(3)에 의해 모든 해를 $I$ 전체로 넓힐 수 있으므로 (4)의 등위이동 $(\varphi_{t,0})$을 얻고, 특히 $M$의 미분동형 $\varphi_{1,0}$을 얻습니다.
:::
