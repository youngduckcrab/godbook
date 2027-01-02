---
title: 매끄러운 함수로 하는 안쪽 어림
title_en: Local Approximation by Smooth Functions in H¹
aliases: [소볼레프 공간에서의 매끄럽게 하기, 약한 기울기가 0 인 원소, 콤팩트 집합 밖에서 0 인 원소의 어림, mollification in Sobolev spaces, zero weak gradient]
kind: theorem
field: partial-differential-equations
msc: ["46E35"]
level: undergrad
summary: 𝐇¹ 의 원소를 매끄럽게 한 함수의 도함수는 약한 도함수를 매끄럽게 한 것과 같다. 이로써 열린집합의 안쪽에서 매끄러운 함수가 도함수까지 함께 원소로 수렴한다는 것을 보이고, 연결 열린집합에서 약한 기울기가 0 이면 상수라는 것과 콤팩트 집합 밖에서 0 인 원소를 시험함수로 어림하는 방법을 얻는다.
requires: [weak-derivative, weak-derivatives-of-classical-functions, sobolev-space-h1, mollification-in-l2, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, multiplication-operators-on-l2-of-an-open-set, square-integrable-functions-on-an-open-set, integral-on-an-open-set, smooth-bump-functions, zero-derivative-on-connected-open-set, connected-space, norms-on-finite-dimensional-spaces]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Dense Subsets 절, 보조정리 sob_denselem2 (sobolev.tex:538–569), 보조정리 sob_denselem1 (sobolev.tex:391–409), 명제 DDRRnDWkpV2 (sobolev.tex:1047–1050), 유계 열린집합의 예 (sobolev.tex:952–984), 그리고 The W^{k,p}_0 spaces 절, 명제 sob_w0_trad1 (sobolev.tex:1715–1722)"
    checked: original
    note: "출처의 보조정리는 폐포가 콤팩트인 열린집합에서 매끄럽게 한 함수가 W^{k,p} 에서 수렴한다는 것이고, (2)의 (i)은 k = 1, p = 2 인 경우이다. 명제 DDRRnDWkpV2 는 (2)의 (ii)에, 보조정리 sob_denselem1 은 (4)의 (i)에 해당하고, 명제 sob_w0_trad1 은 콤팩트 집합 밖에서 0 인 원소가 시험함수의 폐포에 든다는 것으로 (4)의 (ii)에 해당한다. 반례 '시험함수로는 어림하지 못하는 원소'는 유계 열린집합에서 시험함수가 W^{k,p} 에 조밀하지 않다는 출처의 예와 같은 발상이다. 출처는 합성곱과 분포의 도함수를 쓴다. 이 항목은 내적으로 정한 함수로 증명한다."
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces (p.18)"
    checked: original
    note: "출처는 도함수가 거의 모든 점에서 0 이면 상수라는 것을 뒤의 보조정리를 가리키며 쓴다. (3)은 그 사실을 유계가 아닐 수도 있는 연결 열린집합에서 말한 것이다. 이 항목은 매끄럽게 한 함수로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $\Omega_{[\varepsilon]}$과 $u^{[\varepsilon]}$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]], $\mathsf{D}_j u$와 $\mathsf{D}u$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. $C_c^\infty(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이다.

1. (도함수와 순서를 바꾸기) $u \in \mathbf{L}^2(\Omega)$이고 $\mathsf{D}_j u$가 있으면 $\Omega_{[\varepsilon]}$의 모든 점에서 $\partial_j(u^{[\varepsilon]}) = (\mathsf{D}_j u)^{[\varepsilon]}$이다.
2. (안쪽에서의 수렴)
   - (i) $u \in \mathbf{H}^1(\Omega)$이고, 열린집합 $V$의 폐포가 $\Omega$에 포함되는 콤팩트 집합이라 하자. $\varepsilon$이 충분히 작으면 $V \subseteq \Omega_{[\varepsilon]}$이고 $J_V(u^{[\varepsilon]}|_V) \in \mathbf{H}^1(V)$이며, $\varepsilon \to 0$일 때 $J_V(u^{[\varepsilon]}|_V)$는 $\mathbf{H}^1(V)$에서 $\operatorname{res}_V u$로 수렴한다.
   - (ii) $\{J_{\mathbb{R}^n}\varphi : \varphi \in C_c^\infty(\mathbb{R}^n)\}$은 $\mathbf{H}^1(\mathbb{R}^n)$에서 조밀하다.
3. (약한 기울기가 $0$인 원소) $\Omega$가 공집합이 아닌 연결 열린집합이고 $u \in \mathbf{H}^1(\Omega)$가 $\mathsf{D}u = 0$이라 하자. 그러면 실수 $c$가 정확히 하나 있어, $\Omega$에 포함되는 모든 유계 열린집합 $V$에서 $\operatorname{res}_V u = J_V c$이다. $\int_\Omega 1 < \infty$이면, 특히 $\Omega$가 유계이면 $u = J_\Omega c$이다. $\int_\Omega 1 = \infty$이면 $u = 0$이다.
4. (콤팩트 집합 밖에서 $0$인 원소) $K \subseteq \Omega$가 콤팩트이고 $u \in \mathbf{H}^1(\Omega)$가 $\operatorname{res}_{\Omega - K} u = 0$을 만족한다고 하자.
   - (i) $\widetilde{u} = \operatorname{ext}_{\mathbb{R}^n} u$는 $\mathbf{H}^1(\mathbb{R}^n)$의 원소이고 $\mathsf{D}_j\widetilde{u} = \operatorname{ext}_{\mathbb{R}^n}(\mathsf{D}_j u)$이다.
   - (ii) $\varepsilon$이 충분히 작으면 $\varphi_\varepsilon = \widetilde{u}^{[\varepsilon]}|_\Omega$는 $C_c^\infty(\Omega)$의 원소이고, $\varepsilon \to 0$일 때 $J_\Omega\varphi_\varepsilon$은 $\mathbf{H}^1(\Omega)$에서 $u$로 수렴한다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. The notations $\Omega_{[\varepsilon]}$ and $u^{[\varepsilon]}$ are as in the entry on mollification in $\mathbf{L}^2$, $\mathsf{D}_j u$ and $\mathsf{D}u$ as in the entry on weak derivatives, $\mathbf{H}^1(\Omega)$ as in the entry on the Sobolev space, $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set, and $\operatorname{res}_V$, $\operatorname{ext}_\Omega$ as in the entry on restriction and extension by zero. The set $C_c^\infty(\Omega)$ is as in the entry on square-integrable functions on an open set.

1. (Exchanging with the derivative) If $u \in \mathbf{L}^2(\Omega)$ and $\mathsf{D}_j u$ exists, then $\partial_j(u^{[\varepsilon]}) = (\mathsf{D}_j u)^{[\varepsilon]}$ at every point of $\Omega_{[\varepsilon]}$.
2. (Convergence in the interior)
   - (i) Let $u \in \mathbf{H}^1(\Omega)$ and let $V$ be an open set whose closure is a compact set contained in $\Omega$. For sufficiently small $\varepsilon$ we have $V \subseteq \Omega_{[\varepsilon]}$ and $J_V(u^{[\varepsilon]}|_V) \in \mathbf{H}^1(V)$, and $J_V(u^{[\varepsilon]}|_V)$ converges to $\operatorname{res}_V u$ in $\mathbf{H}^1(V)$ as $\varepsilon \to 0$.
   - (ii) The set $\{J_{\mathbb{R}^n}\varphi : \varphi \in C_c^\infty(\mathbb{R}^n)\}$ is dense in $\mathbf{H}^1(\mathbb{R}^n)$.
3. (Elements with zero weak gradient) Let $\Omega$ be a nonempty connected open set and let $u \in \mathbf{H}^1(\Omega)$ satisfy $\mathsf{D}u = 0$. Then there is exactly one real number $c$ with $\operatorname{res}_V u = J_V c$ for every bounded open set $V$ contained in $\Omega$. If $\int_\Omega 1 < \infty$, in particular if $\Omega$ is bounded, then $u = J_\Omega c$. If $\int_\Omega 1 = \infty$, then $u = 0$.
4. (Elements vanishing outside a compact set) Let $K \subseteq \Omega$ be compact and let $u \in \mathbf{H}^1(\Omega)$ satisfy $\operatorname{res}_{\Omega - K} u = 0$.
   - (i) The element $\widetilde{u} = \operatorname{ext}_{\mathbb{R}^n} u$ lies in $\mathbf{H}^1(\mathbb{R}^n)$, and $\mathsf{D}_j\widetilde{u} = \operatorname{ext}_{\mathbb{R}^n}(\mathsf{D}_j u)$.
   - (ii) For sufficiently small $\varepsilon$ the function $\varphi_\varepsilon = \widetilde{u}^{[\varepsilon]}|_\Omega$ is an element of $C_c^\infty(\Omega)$, and $J_\Omega\varphi_\varepsilon$ converges to $u$ in $\mathbf{H}^1(\Omega)$ as $\varepsilon \to 0$.
:::

## 직관

작은 공에서 평균을 낸 뒤 미분하는 것과, 미분한 뒤 평균을 내는 것은 같은 답을 줍니다. 평균은 원소를 조금씩 평행이동한 것을 섞는 일이고, 미분은 평행이동과 순서를 바꾸어도 되기 때문입니다. 그래서 $u$를 매끄럽게 한 함수는 $u$에만 가까워지는 것이 아니라 그 기울기도 $u$의 약한 기울기에 가까워집니다.

이 성질 덕분에 연속미분가능한 함수에서 아는 사실을 $\mathbf{H}^1$로 옮길 수 있습니다. 기울기가 $0$이면 상수라는 사실이 그 첫 예입니다.

어림은 $\Omega$의 안쪽에서만 말합니다. 경계 가까이에서는 평균을 낼 공이 $\Omega$ 밖으로 나가므로 이 방법이 그대로는 통하지 않습니다. 열린집합 전체에서 매끄러운 함수로 어림할 수 있다는 마이어스–세린의 정리가 있지만, 이 강의에서는 증명하지 않고 쓰지도 않습니다.

## 증명

:::idea
$y$의 함수 $\varrho_\varepsilon(x - y)$가 시험함수이므로 약한 도함수의 정의에 바로 넣을 수 있다.
:::

:::hint
(3)에서는 작은 공마다 $u^{[\varepsilon]}$이 상수라는 것을 먼저 본다. 공마다 정해진 상수는 한 점에서 그 값이 공에 따르지 않으므로 $\Omega$ 위의 함수가 되고, 이 함수는 점마다 그 둘레에서 상수이다.
:::

:::proof
매끄럽게 하기의 번호를 "매끄럽게 (1)"처럼 적는다.

**(1).** $x \in \Omega_{[\varepsilon]}$이고 $\varphi(y) = \varrho_\varepsilon(x - y)$라 하면 $\varphi \in C_c^\infty(\Omega)$이고 $\partial_j\varphi(y) = -(\partial_j\varrho_\varepsilon)(x - y)$이다. 매끄럽게 (1)에 의해
$$
\begin{aligned}
\partial_j(u^{[\varepsilon]})(x) &= -\langle u, J_\Omega(\partial_j\varphi) \rangle \\
&= \langle \mathsf{D}_ju, J_\Omega\varphi \rangle \\
&= (\mathsf{D}_ju)^{[\varepsilon]}(x)
\end{aligned}
$$
이다.

**(2).** (i) $V \subseteq \Omega_{[\varepsilon]}$이면 매끄럽게 (3)에 의해 $u^{[\varepsilon]}|_V$와 $(\mathsf{D}_ju)^{[\varepsilon]}|_V$는 $\mathcal{R}^2(V)$의 원소이다. (1)과 [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathsf{D}_jJ_V(u^{[\varepsilon]}|_V) = J_V((\mathsf{D}_ju)^{[\varepsilon]}|_V)$이다. 매끄럽게 (3)을 $u$와 $\mathsf{D}_ju$에 쓰면 이들은 $\operatorname{res}_V u$와 $\operatorname{res}_V(\mathsf{D}_ju) = \mathsf{D}_j(\operatorname{res}_V u)$로 수렴한다.

(ii) $u \in \mathbf{H}^1(\mathbb{R}^n)$이라 하자. (i)과 같은 계산을 매끄럽게 (2)로 하면 $J_{\mathbb{R}^n}(u^{[\varepsilon]})$은 $\mathbf{H}^1(\mathbb{R}^n)$에서 $u$로 수렴한다. 그러므로 $g$와 $\partial_jg$가 모두 $\mathcal{R}^2(\mathbb{R}^n)$의 원소인 매끄러운 $g$를 어림하면 된다. $\beta$를 $C(0, 1)$과 $B(0, 2)$의 [[smooth-bump-functions|범프 함수]]라 하고 자연수 $r$에 대하여 $\beta_r(x) = \beta(x/r)$로 두면 $\beta_rg \in C_c^\infty(\mathbb{R}^n)$이다. $|\partial_j\beta| \le B$이면
$$
\begin{aligned}
&\lVert \partial_jg - \partial_j(\beta_rg) \rVert_{\mathbb{R}^n} \\
&\quad \le \lVert (1 - \beta_r)\partial_jg \rVert_{\mathbb{R}^n} + \frac{B}{r}\lVert g \rVert_{\mathbb{R}^n}
\end{aligned}
$$
이다. $r \to \infty$일 때 $\beta_r$은 $0$과 $1$ 사이의 값을 갖고 모든 콤팩트 집합 위에서 $1$로 고르게 수렴하므로, [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (6)에 의해 $\lVert (1 - \beta_r)g \rVert_{\mathbb{R}^n}$과 $\lVert (1 - \beta_r)\partial_jg \rVert_{\mathbb{R}^n}$은 $0$으로 수렴한다.

**(3).** $\Omega$의 점 $a$와 $C(a, r) \subseteq \Omega$인 $r > 0$에 대하여 $B = B(a, r)$라 하자. $\varepsilon$이 작으면 (1)에 의해 $u^{[\varepsilon]}$의 편도함수는 $B$에서 모두 $0$이므로 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (1)에 의해 $u^{[\varepsilon]}$은 $B$에서 상수이다. 상수함수가 주는 원소 전체 $\{J_Bc : c \in \mathbb{R}\}$은 유한차원 부분공간이므로 $\mathbf{L}^2(B)$에서 닫혀 있고, (2)의 (i)에 의해 $\operatorname{res}_B u = J_Bc_B$인 실수 $c_B$가 있다. $B \ne \emptyset$이므로 $c_B$는 하나뿐이다.

중심이 어디이든 $C(p, r) \subseteq \Omega$인 공 $B(p, r)$를 이런 공이라 하자. $a$를 품는 이런 두 공 $B$, $B'$에서 $B \cap B'$은 공집합이 아닌 열린집합이고 거기로의 제한에서 $c_B = c_{B'}$이다. 그래서 $a$를 품는 아무 이런 공 $B$의 $c_B$를 $g(a)$로 두면 함수 $g : \Omega \to \mathbb{R}$가 정해지고, $g$는 이런 공 하나하나의 위에서 상수이다. $g$의 편도함수는 모두 $0$이고 $\Omega$는 연결이므로 같은 항목의 (4)에 의해 $g$는 어떤 상수 $c$이다. $V \subseteq \Omega$가 유계 열린집합이면 $c$는 $\mathcal{R}^2(V)$의 원소이고, 이런 공 $B$마다 $\operatorname{res}_V u$와 $J_Vc$를 $V \cap B$로 제한한 것이 같으므로 제한과 영 연장의 (4)에 의해 $\operatorname{res}_V u = J_Vc$이다. $\Omega$에 공집합이 아닌 유계 열린집합이 있으므로 $c$는 하나뿐이다.

$\int_\Omega 1 < \infty$이면 $J_\Omega c$가 정해지고, 위의 공마다 제한이 $u$의 제한과 같으므로 $u = J_\Omega c$이다. $\int_\Omega 1 = \infty$라 하자. 모든 $K \in \mathcal{K}(\Omega)$는 $\Omega$에 포함되는 어떤 유계 열린집합 $V$에 포함되므로
$$
c^2\int_K 1 \le \lVert \operatorname{res}_V u \rVert^2 \le \lVert u \rVert^2
$$
이다. $\int_K 1$은 얼마든지 클 수 있으므로 $c = 0$이고, 위의 공마다 제한이 $0$이므로 $u = 0$이다.

**(4).** (i) $w_j = \operatorname{ext}_{\mathbb{R}^n}(\mathsf{D}_ju)$라 하자. $\mathbb{R}^n$은 $\Omega$와 $\mathbb{R}^n - K$의 합집합이다. $\Omega$에서는 $\operatorname{res}_\Omega w_j = \mathsf{D}_ju = \mathsf{D}_j(\operatorname{res}_\Omega\widetilde{u})$이다. $W = \mathbb{R}^n - K$에서는 $\operatorname{res}_W\widetilde{u} = 0$이고 $\operatorname{res}_W w_j = 0$임을 보이자. 약한 도함수의 (5)의 (i)에 의해 $\operatorname{res}_{\Omega - K}(\mathsf{D}_ju) = 0$이므로, $z \in \mathbf{L}^2(\Omega)$가 $\operatorname{res}_{\Omega - K}z = 0$을 만족하면 $\operatorname{res}_W(\operatorname{ext}_{\mathbb{R}^n}z) = 0$이라는 것을 보이면 된다. $\psi \in C_c(W)$를 $0$으로 늘인 함수 $\widetilde{\psi}$는 $K$를 품는 어떤 열린집합 $O$에서 $0$이다. $V = O \cap \Omega$로 두면 제한과 영 연장의 (6)에 의해 $z = \operatorname{ext}_\Omega(\operatorname{res}_V z)$이므로
$$
\begin{aligned}
&\langle \operatorname{res}_W(\operatorname{ext}_{\mathbb{R}^n}z), J_W\psi \rangle = \langle z, J_\Omega(\widetilde{\psi}|_\Omega) \rangle \\
&\quad = \langle \operatorname{res}_V z, J_V(\widetilde{\psi}|_V) \rangle = 0
\end{aligned}
$$
이다. 이런 $\psi$가 주는 원소는 $\mathbf{L}^2(W)$에서 조밀하다. 이제 약한 도함수의 (5)의 (ii)에 의해 $w_j = \mathsf{D}_j\widetilde{u}$이다.

(ii) $K = \emptyset$이면 $u = 0$이다. 아니면 매끄럽게 (1)에 의해 $K \subseteq \Omega_{[r]}$인 $r > 0$이 있다. $K$까지의 거리는 $K$의 점에서 얻어지므로 $K_r = \{y : \operatorname{dist}(y, K) \le r\}$은 $\Omega$에 포함되고, 유계인 닫힌집합이므로 콤팩트이다. $\varepsilon < r$이고 $x \notin K_r$이면 $\varrho_\varepsilon(x - \cdot)$은 $\mathbb{R}^n - K$에 포함되는 콤팩트 집합 밖에서 $0$이고 $\operatorname{res}_W\widetilde{u} = 0$이므로 $\widetilde{u}^{[\varepsilon]}(x) = 0$이다. 따라서 $\varphi_\varepsilon \in C_c^\infty(\Omega)$이다. (2)의 (ii)의 증명에서 보았듯이 $J_{\mathbb{R}^n}(\widetilde{u}^{[\varepsilon]})$은 $\mathbf{H}^1(\mathbb{R}^n)$에서 $\widetilde{u}$로 수렴하므로, $\Omega$로 제한하면 $J_\Omega\varphi_\varepsilon$은 $\mathbf{H}^1(\Omega)$에서 $u$로 수렴한다.
:::

## 예시와 반례

:::example[절댓값을 매끄럽게 하기]
$\Omega = (-1, 1)$이고 $u$가 $|x|$가 주는 원소라 합시다. $\mathsf{D}_1u$는 $x < 0$에서 $-1$, $x > 0$에서 $1$인 함수가 주는 원소이므로, (1)에 의해 $(u^{[\varepsilon]})'(0) = (\mathsf{D}_1u)^{[\varepsilon]}(0) = -\frac{1}{2} + \frac{1}{2} = 0$입니다. $\varepsilon < \frac{1}{2}$일 때 $\varepsilon \le |x| < 1 - \varepsilon$에서는 $(u^{[\varepsilon]})'(x) = x/|x|$입니다. 꺾인 곳이 둥글게 다듬어지고 나머지 기울기는 그대로입니다.
:::

:::counterexample[연결이 아니면 상수가 아니다]
$\Omega = (0, 1) \cup (2, 3)$이고 $u$가 $(0, 1)$의 지시함수가 주는 원소이면 $\mathsf{D}_1u = 0$이지만 $u$는 상수함수가 주는 원소가 아닙니다. (3)에서 연결이라는 가정을 뺄 수 없습니다.
:::

:::counterexample[시험함수로는 어림하지 못하는 원소]
$\Omega = (0, 1)$이고 $u = J_\Omega 1$이라 합시다. $u \in \mathbf{H}^1(\Omega)$입니다. $\varphi \in C_c^\infty(\Omega)$이고 $v = J_\Omega x$이면 부분적분에 의해 $\langle \mathsf{D}_1J_\Omega\varphi, v \rangle = -\langle J_\Omega\varphi, J_\Omega 1 \rangle$입니다. 시험함수가 주는 원소가 $\mathbf{H}^1(\Omega)$에서 $u$로 수렴한다면 극한에서 $0 = -1$이 되어 모순입니다. (4)에서 콤팩트 집합 밖에서 $0$이라는 조건이 없으면 결론이 깨집니다.
:::

## 확인 질문

:::check[(3)에서 $\Omega = \mathbb{R}^n$이면 $c$는 무엇인가?]
$\int_{\mathbb{R}^n} 1 = \infty$이므로 $u = 0$이고 $c = 0$입니다. $\mathbf{L}^2(\mathbb{R}^n)$의 원소 가운데 기울기가 $0$인 것은 $0$뿐입니다.
:::

:::check[$u \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_ju$가 모두 연속함수 $g_j$가 주는 원소이면 $u$는 연속미분가능한 함수가 주는 원소인가?]
$\Omega$의 작은 공 위에서 $u^{[\varepsilon]}$의 기울기는 $g_j^{[\varepsilon]}$이고 이것은 안쪽에서 $g_j$로 고르게 수렴합니다. 공의 중심에서의 값을 뺀 함수들도 고르게 수렴하므로 $u$는 그 공에서 연속함수가 주는 원소이고, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (iii)에 의해 그 함수는 편도함수가 $g_j$인 연속미분가능한 함수입니다. 겹치는 공에서 두 연속함수는 같으므로 $\Omega$ 전체에서 하나의 함수가 됩니다.
:::
