---
title: 영 연장과 공 위에서 0 인 원소
title_en: Extension by Zero and Elements Vanishing on a Ball
aliases: [𝐇¹₀ 의 영 연장, 구멍 위에서 0 인 원소, extension by zero in H¹₀]
kind: theorem
field: partial-differential-equations
msc: ["46E35", "35J25"]
level: undergrad
summary: "경계에서 0 인 원소를 바깥으로 0 으로 늘이면 더 큰 열린집합에서도 경계에서 0 인 원소이고 약한 도함수는 0 으로 늘인 것이다. 닫힌 공을 뺀 열린집합에서 이렇게 얻는 원소들은 정확히 그 공 위에서 0 인 원소들이다. 유계 볼록 열린집합에서는 0 으로 늘여도 𝐇¹ 에 든다는 것이 경계에서 0 이라는 것과 같다."
requires: [open-set-in-metric-space, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, open-ball, convex-set, square-integrable-functions-on-an-open-set, weak-derivatives-of-classical-functions, smooth-bump-functions, product-and-change-of-variables-in-h1, change-of-variables-in-l2]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "The W^{k,p}_0 spaces 절, 영 연장의 명제 sob_expand_WKP (sobolev.tex:1616–1634), 명제 sob_expand_WKP_Conv (sobolev.tex:1792–1806), Dense Subsets 절, 보조정리 sob_denselem1 (sobolev.tex:391–409)"
    checked: original
    note: "앞의 명제는 영 연장의 약한 도함수가 약한 도함수의 영 연장이고 ℝⁿ 에서 W^{k,p} 에 든다는 것으로 (1)에 해당한다. (2)와 (3)은 원소를 한 점을 중심으로 조금 늘이거나 줄인 뒤 극한을 잡아 증명한다. 명제 sob_expand_WKP_Conv 는 (3)과 같은 판정을 경계에 관한 선분 조건을 만족하는 열린집합에서 말하고, 원소를 평행이동해 증명한다. 보조정리 sob_denselem1 은 콤팩트 집합 밖에서 0 인 원소를 0 으로 늘이는 것으로 (1)의 (ii)와 관련된다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 10, Theorem 10.2 의 증명 (p.59)"
    checked: original
    note: "출처는 작은 영역의 H¹₀ 의 원소를 0 으로 늘이면 큰 영역의 H¹₀ 에 든다는 것을, 어림하는 시험함수를 0 으로 늘일 수 있다는 것에서 얻는다. (1)의 (i)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이다. $\mathbf{L}^2(\Omega)$와 $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\mathbf{H}^1_0(\Omega)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 것이다. $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]이다.

1. (영 연장) $E \subseteq \Omega$가 열린집합이라 하자.
   - (i) $w \in \mathbf{H}^1_0(E)$이면 $\operatorname{ext}_\Omega w \in \mathbf{H}^1_0(\Omega)$이고 모든 $j$에서
     $$
     \mathsf{D}_j(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{D}_jw)
     $$
     이며 $\lVert \operatorname{ext}_\Omega w \rVert_{\mathbf{H}^1} = \lVert w \rVert_{\mathbf{H}^1}$이다. 따라서 $\operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$는 $\mathbf{H}^1_0(\Omega)$의 닫힌 부분공간이다.
   - (ii) $u \in \mathbf{H}^1(\Omega)$이고 $E$에 포함되는 콤팩트 집합 $K$가 있어 $\operatorname{res}_{\Omega - K}u = 0$이면, $\operatorname{res}_Eu \in \mathbf{H}^1_0(E)$이고 $u = \operatorname{ext}_\Omega(\operatorname{res}_Eu)$이다.
2. (공 위에서 $0$인 원소) $r > 0$이고 $C(p, r) \subseteq \Omega$이며 $E = \Omega - C(p, r)$라 하자. 그러면
   $$
   \begin{aligned}
   &\operatorname{ext}_\Omega(\mathbf{H}^1_0(E)) \\
   &\ = \{v \in \mathbf{H}^1_0(\Omega) : \operatorname{res}_{B(p,r)}v = 0\}
   \end{aligned}
   $$
   이다.
3. (볼록한 영역에서의 판정) $\Omega$가 공집합이 아닌 유계 [[convex-set|볼록]] 열린집합이고 $u \in \mathbf{H}^1(\Omega)$라 하자. $u \in \mathbf{H}^1_0(\Omega)$인 것은 정확히 $\operatorname{ext}_{\mathbb{R}^n}u \in \mathbf{H}^1(\mathbb{R}^n)$일 때이다. 열린 공과, 비퇴화 닫힌 상자의 내부는 이런 $\Omega$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be open.

1. (Extension by zero) Let $E \subseteq \Omega$ be open.
   - (i) If $w \in \mathbf{H}^1_0(E)$, then $\operatorname{ext}_\Omega w \in \mathbf{H}^1_0(\Omega)$, for every $j$
     $$
     \mathsf{D}_j(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{D}_jw),
     $$
     and $\lVert \operatorname{ext}_\Omega w \rVert_{\mathbf{H}^1} = \lVert w \rVert_{\mathbf{H}^1}$. Hence $\operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$ is a closed subspace of $\mathbf{H}^1_0(\Omega)$.
   - (ii) If $u \in \mathbf{H}^1(\Omega)$ and there is a compact set $K \subseteq E$ with $\operatorname{res}_{\Omega - K}u = 0$, then $\operatorname{res}_Eu \in \mathbf{H}^1_0(E)$ and $u = \operatorname{ext}_\Omega(\operatorname{res}_Eu)$.
2. (Elements vanishing on a ball) Let $r > 0$, $C(p, r) \subseteq \Omega$ and $E = \Omega - C(p, r)$. Then
   $$
   \begin{aligned}
   &\operatorname{ext}_\Omega(\mathbf{H}^1_0(E)) \\
   &\ = \{v \in \mathbf{H}^1_0(\Omega) : \operatorname{res}_{B(p,r)}v = 0\}.
   \end{aligned}
   $$
3. (A criterion on convex domains) Let $\Omega$ be a nonempty bounded convex open set and $u \in \mathbf{H}^1(\Omega)$. Then $u \in \mathbf{H}^1_0(\Omega)$ exactly when $\operatorname{ext}_{\mathbb{R}^n}u \in \mathbf{H}^1(\mathbb{R}^n)$. Open balls and interiors of nondegenerate closed boxes are such $\Omega$.
:::

## 직관

테두리에서 높이가 $0$인 막은 바깥의 평평한 바닥과 이음매 없이 이어집니다. 그래서 (1)처럼 밖을 $0$으로 채워도 꺾이기만 할 뿐 끊기지 않고, 약한 도함수에는 새로 생기는 것이 없습니다. 원판 모양의 막이 테두리 전체에서 높이 $1$이라면 밖을 $0$으로 채울 때 절벽이 생기고, 절벽에는 제곱적분가능한 약한 도함수가 없습니다.

(2)는 구멍이 난 영역을 다루는 두 방법이 같다고 말합니다. 하나는 구멍을 잘라 낸 영역 $E$에서 테두리를 $0$으로 두는 것이고, 다른 하나는 영역을 그대로 두고 구멍 위에서 $0$이 되라고 요구하는 것입니다. 뒤의 방법에서는 공간이 모두 하나의 $\mathbf{H}^1_0(\Omega)$ 안에 있으므로 구멍의 크기가 바뀔 때 비교하기가 쉽습니다.

증명의 요령은 원소를 $p$를 중심으로 조금 부풀리는 것입니다. 공 위에서 $0$이던 원소는 부풀리면 조금 더 큰 공에서 $0$이 되고, 그러면 구멍의 테두리에서 떨어진 콤팩트 집합 밖에서 $0$이 됩니다.

## 증명

:::idea
(2)에서는 원소를 공 가까이의 부분과 먼 부분으로 나눕니다. 먼 부분은 잘라내기로 다루고, 가까운 부분은 $x$에서의 값이 원래의 $p + (x - p)/s$에서의 값이 되도록 늘입니다($s > 1$). $s \to 1$일 때 원래의 원소로 돌아옵니다.
:::

:::hint
늘인 원소가 어느 콤팩트 집합 밖에서 $0$인지 적어 보세요. 그 집합이 $E$에 포함되면 (1)의 (ii)를 쓸 수 있습니다.
:::

:::hint
(3)에서는 거꾸로 $\Omega$의 한 점을 중심으로 줄입니다. 볼록이면 줄인 집합의 폐포가 $\Omega$에 포함됩니다.
:::

:::proof
**1의 증명.** (i) $\varphi \in C_c^\infty(E)$를 $\Omega$까지 $0$으로 늘인 함수 $\widetilde{\varphi}$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (5)에 의해 $C_c^\infty(\Omega)$의 원소이고 $\partial_j\widetilde{\varphi}$는 $\partial_j\varphi$를 $0$으로 늘인 함수이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)에 의해 $w = J_E\varphi$에서 (i)의 등식이 성립하고 $\operatorname{ext}_\Omega w \in \mathbf{H}^1_0(\Omega)$이다. $\operatorname{ext}_\Omega$는 $\mathbf{L}^2$의 내적을 보존하므로 이런 $w$에서 $\mathbf{H}^1$의 노름이 보존된다.

$w \in \mathbf{H}^1_0(E)$이고 $\psi \in C_c^1(\Omega)$라 하자. 양변이 $w \in \mathbf{H}^1(E)$의 연속함수이므로 위의 경우에서
$$
\begin{aligned}
&\langle \operatorname{ext}_\Omega w, J_\Omega\partial_j\psi \rangle \\
&\quad = -\langle \operatorname{ext}_\Omega(\mathsf{D}_jw), J_\Omega\psi \rangle
\end{aligned}
$$
가 나온다. 따라서 $\mathsf{D}_j(\operatorname{ext}_\Omega w) = \operatorname{ext}_\Omega(\mathsf{D}_jw)$이고 노름이 보존된다. $\operatorname{ext}_\Omega : \mathbf{H}^1_0(E) \to \mathbf{H}^1(\Omega)$는 연속이고 조밀한 집합을 $\mathbf{H}^1_0(\Omega)$ 안으로 보내므로 상이 $\mathbf{H}^1_0(\Omega)$에 포함된다. 노름을 보존하는 선형사상에 의한 완비 공간의 상은 완비이므로 상은 닫혀 있다.

(ii) 소볼레프 공간 𝐇¹(Ω) 의 (2)에 의해 $\operatorname{res}_Eu \in \mathbf{H}^1(E)$이다. $E - K \subseteq \Omega - K$이므로 𝐋² 에서의 제한과 영 연장의 (5)에 의해 $\operatorname{res}_{E - K}(\operatorname{res}_Eu) = 0$이고, 공간 𝐇¹₀(Ω) 의 (1)의 (ii)에 의해 $\operatorname{res}_Eu \in \mathbf{H}^1_0(E)$이다. 뒤의 등식은 𝐋² 에서의 제한과 영 연장의 (6)이다.

**2의 증명.** $w \in \mathbf{H}^1_0(E)$라 하자. $\varphi \in C_c(E)$이면 $\widetilde{\varphi}$는 $B(p, r)$에서 $0$이므로 $\operatorname{res}_{B(p,r)}(\operatorname{ext}_\Omega J_E\varphi) = 0$이고, 연속성에서 $\operatorname{res}_{B(p,r)}(\operatorname{ext}_\Omega w) = 0$이다. (1)과 함께 왼쪽이 오른쪽에 포함된다.

거꾸로 $v \in \mathbf{H}^1_0(\Omega)$이고 $\operatorname{res}_{B(p,r)}v = 0$이라 하자. $C(p, r)$는 콤팩트이므로 $C(p, r + 3\delta) \subseteq \Omega$인 양수 $\delta$가 있다. $0 < s < t$일 때 $C(p, s)$와 $B(p, t)$의 [[smooth-bump-functions|범프 함수]]를 $\beta_{s,t}$로 쓰자. $\beta_{s,t}$는 $C(p, s)$에서 $1$이고 $B(p, t)$ 밖에서 $0$이다. $\eta = \beta_{r+\delta,\,r+2\delta}$라 하고
$$
v_1 = \mathsf{M}_{1 - \eta}v, \qquad v_2 = \mathsf{M}_\eta v
$$
로 두면 $v = v_1 + v_2$이다.

**먼 부분.** 공간 𝐇¹₀(Ω) 의 (3)에 의해 $v_1 \in \mathbf{H}^1_0(\Omega)$이고, $B(p, r + \delta)$에서 $1 - \eta = 0$이므로 $\operatorname{res}_{B(p,r+\delta)}v_1 = 0$이다. $\chi = \beta_{r+\delta/3,\,r+2\delta/3}$로 두자. $\chi$는 $B(p, r + \delta)$에 포함되는 콤팩트 집합 밖에서 $0$이므로 $\psi \in C_c(\Omega)$이면
$$
\begin{aligned}
&\langle \mathsf{M}_\chi v_1, J_\Omega\psi \rangle = \langle v_1, J_\Omega(\chi\psi) \rangle \\
&\ = \langle \operatorname{res}_{B(p,r+\delta)}v_1, J_{B(p,r+\delta)}(\chi\psi) \rangle = 0
\end{aligned}
$$
이다(𝐋² 에서의 제한과 영 연장의 (2)). 따라서 $\mathsf{M}_\chi v_1 = 0$이고 $\mathsf{M}_{1-\chi}v_1 = v_1$이다. 양수 $\varepsilon$에 대하여 $\lVert J_\Omega\varphi - v_1 \rVert_{\mathbf{H}^1} < \varepsilon$인 $\varphi \in C_c^1(\Omega)$를 잡자. $(1 - \chi)\varphi$는 $E$에 포함되는 콤팩트 집합 밖에서 $0$이므로 $J_\Omega((1 - \chi)\varphi) \in \operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$이다. [[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (1)에 의해 $\mathsf{M}_{1-\chi}$는 $\mathbf{H}^1(\Omega)$의 유계 작용소이므로, $\varepsilon \to 0$일 때 $J_\Omega((1 - \chi)\varphi)$는 $\mathsf{M}_{1-\chi}v_1 = v_1$에 얼마든지 가까워진다. (1)의 (i)에 의해 $v_1 \in \operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$이다.

**가까운 부분.** $\operatorname{res}_{B(p,r)}v_2 = 0$이고 $v_2 \in \mathbf{H}^1_0(\Omega)$는 $C(p, r + 2\delta)$ 밖에서 $0$이다. $z = \operatorname{ext}_{\mathbb{R}^n}v_2$로 두면 (1)에 의해 $z \in \mathbf{H}^1(\mathbb{R}^n)$이다. $s > 1$에 대하여 $T_s(x) = p + s^{-1}(x - p)$, $w_s = T_s^*z$로 두자. 약한 도함수의 곱과 변수변환의 (2)에 의해 $w_s \in \mathbf{H}^1(\mathbb{R}^n)$이고 $\mathsf{D}_jw_s = s^{-1}T_s^*(\mathsf{D}_jz)$이므로, [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (4)에 의해 $s \to 1$일 때 $w_s \to z$가 $\mathbf{H}^1(\mathbb{R}^n)$에서 성립한다.

$z$는 $B(p, r)$와 $\mathbb{R}^n - C(p, r + 2\delta)$로 제한하면 $0$이므로, 그 항목의 (2)의 (iv)에 의해 $w_s$는 $B(p, sr)$와 $\mathbb{R}^n - C(p, s(r + 2\delta))$로 제한하면 $0$이다. $s$를 $s(r + 2\delta) < r + 3\delta$가 되도록 $1$에 가깝게 잡고
$$
\begin{aligned}
K_s = \{x :\ &sr \le \lVert x - p \rVert \\
&\le s(r + 2\delta)\}
\end{aligned}
$$
로 두자. $K_s$는 $E$에 포함되는 콤팩트 집합이고, 𝐋² 에서의 제한과 영 연장의 (4)에 의해 $\operatorname{res}_{\mathbb{R}^n - K_s}w_s = 0$이다. $\operatorname{res}_\Omega w_s$에 (1)의 (ii)를 쓰면 $\operatorname{res}_\Omega w_s \in \operatorname{ext}_\Omega(\mathbf{H}^1_0(E))$이다. $s \to 1$일 때 $\operatorname{res}_\Omega w_s \to \operatorname{res}_\Omega z = v_2$이고 이 공간은 닫혀 있으므로 $v_2$도 그 원소이다. 따라서 $v = v_1 + v_2$도 그렇다.

**3의 증명.** $u \in \mathbf{H}^1_0(\Omega)$이면 (1)을 $\Omega \subseteq \mathbb{R}^n$에 쓴다. 거꾸로 $z = \operatorname{ext}_{\mathbb{R}^n}u \in \mathbf{H}^1(\mathbb{R}^n)$라 하자. $p \in \Omega$와 $B(p, \rho) \subseteq \Omega$인 양수 $\rho$를 잡는다.

$x \in \overline{\Omega}$이고 $0 \le t < 1$이면 $p + t(x - p) \in \Omega$이다. $y \in \Omega$를 $t\lVert x - y \rVert < (1 - t)\rho$가 되도록 $x$에 가깝게 잡고 $q = p + \frac{t}{1 - t}(x - y)$로 두면, $q \in B(p, \rho) \subseteq \Omega$이고 $p + t(x - p) = ty + (1 - t)q$이며 $\Omega$가 볼록이기 때문이다.

$s > 1$에 대하여 $T_s(x) = p + s(x - p)$, $w_s = T_s^*z$로 두자. 앞에서처럼 $w_s \in \mathbf{H}^1(\mathbb{R}^n)$이고 $s \to 1$일 때 $\mathbf{H}^1(\mathbb{R}^n)$에서 $w_s \to z$이다. $z$는 $\mathbb{R}^n - \overline{\Omega}$로 제한하면 $0$이므로 $w_s$는 $\mathbb{R}^n - K_s$로 제한하면 $0$이다. 여기서 $K_s = \{p + s^{-1}(x - p) : x \in \overline{\Omega}\}$는 콤팩트이고 방금 보인 것에 의해 $\Omega$에 포함된다. 공간 𝐇¹₀(Ω) 의 (1)의 (ii)에 의해 $\operatorname{res}_\Omega w_s \in \mathbf{H}^1_0(\Omega)$이고, $s \to 1$일 때 $\operatorname{res}_\Omega w_s \to \operatorname{res}_\Omega z = u$이므로 $u \in \mathbf{H}^1_0(\Omega)$이다.

열린 공과 비퇴화 닫힌 상자의 내부가 공집합이 아닌 유계 볼록 열린집합이라는 것은 정의에서 나온다.
:::

## 예시와 반례

:::example[고리에서 원판으로]
$n = 2$, $\Omega = B(0, 2)$, $E = \Omega - C(0, 1)$이라 합니다. $E$에서 $w(x) = (\lVert x \rVert - 1)(2 - \lVert x \rVert)$로 정한 함수는 $E$의 경계에서 $0$입니다. 이것을 $C(0, 1)$에서 $0$으로 늘이면 원 $\lVert x \rVert = 1$에서 꺾이지만 연속이고, 약한 도함수는 꺾인 원을 빼고 미분한 함수가 줍니다. (2)의 오른쪽에 드는 원소의 모습입니다.
:::

:::counterexample[경계에서 0 이 아니면 늘인 것이 𝐇¹ 에 들지 않는다]
$\Omega = B(0, 1)$이고 $u = J_\Omega1$이면 $u \in \mathbf{H}^1(\Omega)$이지만 $\operatorname{ext}_{\mathbb{R}^n}u$는 공의 지시함수가 주는 원소이고, [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (7)과 (3)에 의해 $\mathbf{H}^1(\mathbb{R}^n)$에 들지 않습니다.
:::

:::counterexample[볼록이 아니면 (3)이 거짓일 수 있다]
$n = 1$, $\Omega = (-1, 1) - \{0\}$이고 $f(t) = 1 - |t|$, $u = J_\Omega f$라 합니다. $u$를 $0$으로 늘인 원소는 $|t| < 1$에서 $1 - |t|$이고 그 밖에서 $0$인 연속함수가 주므로 $\mathbf{H}^1(\mathbb{R})$에 듭니다. 그러나 $u \notin \mathbf{H}^1_0(\Omega)$입니다. $t > 0$에서 $1$, $t < 0$에서 $-1$인 함수 $g$는 $\Omega$에서 연속미분가능하고 $g' = 0$이므로, $u \in \mathbf{H}^1_0(\Omega)$라면 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 (5)에 의해 $\langle \mathsf{D}_1u, J_\Omega g \rangle = 0$이어야 합니다. 실제로는 $f' = -g$이므로 이 값은 $-2$입니다. $u$는 경계의 점 $0$에서 $1$에 가깝고, 늘인 원소는 그것을 보지 못합니다.
:::

## 확인 질문

:::check[(2)에서 p 를 중심으로 늘일 때 왜 먼저 가까운 부분만 떼어 내는가?]
$v$ 전체를 늘이면 $\Omega$의 바깥 테두리 쪽에서 $\Omega$를 벗어날 수 있기 때문입니다. $v_2$는 $C(p, r + 2\delta)$ 밖에서 $0$이므로 조금 늘여도 $C(p, r + 3\delta) \subseteq \Omega$ 안에 머뭅니다.
:::

:::check[(2)의 오른쪽에서 B(p, r) 대신 구면 위에서 0 이라고 쓰면 안 되는가?]
이 단원의 말로는 쓸 수 없습니다. 구면 $\lVert x - p \rVert = r$의 부피는 $0$이라서 $\mathbf{L}^2(\Omega)$의 원소를 그 위에서 읽을 수 없습니다. 열린 공 $B(p, r)$로의 제한은 읽을 수 있습니다.
:::
