---
title: 𝐋² 에서의 제한과 영 연장
title_en: Restriction and Extension by Zero in L²
aliases: [L² 의 제한 작용소, 영 연장, 0 으로 늘이기, restriction operator, extension by zero]
kind: theorem
field: functional-analysis
msc: ["46E30"]
level: undergrad
summary: 열린집합을 그 열린 부분집합으로 줄이면 𝐋² 의 원소도 따라 줄어들고, 거꾸로 부분집합의 원소는 0 으로 늘어난다는 것을 보인다. 두 작용소가 서로 수반이라는 것, 부피가 0 인 벽으로 나눈 조각마다 내적이 갈라진다는 것, 작은 열린집합들에서 0 인 원소는 0 이라는 것을 증명한다.
requires: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, integral-on-an-open-set, completion-of-an-inner-product-space, hilbert-space, bounded-linear-operator, smooth-bump-functions, boundary, compact-space, closed-box-in-rn, polygonal-connectedness-of-open-sets, sum-over-a-finite-set]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "The W₀^{k,p} spaces 절, 영 연장의 명제, sobolev.tex:1616–1634"
    checked: original
    note: "출처는 르베그 적분가능한 함수를 쓰므로 함수의 제한과 0 으로 늘린 함수를 따로 증명할 것 없이 쓴다. 이 항목의 원소는 함수가 아니므로 두 작용소를 먼저 정해야 한다. 진술의 (1)–(7)과 증명은 이 강의의 정의에 맞추어 적었다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이고 $V \subseteq \Omega$는 열린집합이다. 둘 다 공집합이어도 된다. $\mathcal{R}^2(\Omega)$와 $C_c(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 것이다. $N$이 $\Omega$에서 [[integral-on-an-open-set|뺄 수 있는 집합]]이면 $f \in \mathcal{R}^2(\Omega - N)$이 주는 원소도 $J_\Omega f$로 쓴다. $\partial V$는 $V$의 [[boundary|경계]]이다. $\varphi \in C_c(V)$를 $\Omega$까지 $0$으로 늘인 함수를 $\widetilde{\varphi} \in C_c(\Omega)$로 쓴다.

1. (제한) 모든 $f \in \mathcal{R}^2(\Omega)$에서
   $$
   \operatorname{res}_V(J_\Omega f) = J_V(f|_V)
   $$
   인 연속 사상 $\operatorname{res}_V : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(V)$가 정확히 하나 있다. $\operatorname{res}_V$는 선형이고 모든 $u$에서 $\lVert \operatorname{res}_V u \rVert \le \lVert u \rVert$이다. $N$이 $\Omega$에서 뺄 수 있는 집합이고 $f \in \mathcal{R}^2(\Omega - N)$이면 $\operatorname{res}_V(J_\Omega f)$는 $f$를 $V - N$으로 제한한 함수가 주는 $\mathbf{L}^2(V)$의 원소이다.
2. (영 연장)
   - (i) 모든 $\varphi \in C_c(V)$에서 $\operatorname{ext}_\Omega(J_V\varphi) = J_\Omega\widetilde{\varphi}$인 연속 사상 $\operatorname{ext}_\Omega : \mathbf{L}^2(V) \to \mathbf{L}^2(\Omega)$가 정확히 하나 있다. $\operatorname{ext}_\Omega$는 선형이고 내적을 보존한다.
   - (ii) 모든 $w \in \mathbf{L}^2(V)$와 $u \in \mathbf{L}^2(\Omega)$에서
     $$
     \begin{gathered}
     \langle \operatorname{ext}_\Omega w, u \rangle = \langle w, \operatorname{res}_V u \rangle, \\
     \operatorname{res}_V(\operatorname{ext}_\Omega w) = w
     \end{gathered}
     $$
     이다. 특히 $\operatorname{res}_V$는 전사이다.
   - (iii) $\partial V \cap \Omega$가 $\Omega$에서 뺄 수 있는 집합이고 $f \in \mathcal{R}^2(V)$라 하자. $V$에서 $f$이고 $\Omega - (V \cup \partial V)$에서 $0$인 함수를 $f_0$이라 하면 $f_0 \in \mathcal{R}^2(\Omega - \partial V)$이고 $\operatorname{ext}_\Omega(J_V f) = J_\Omega f_0$이다.
3. (나누기) $q$가 자연수이고 $V_1, \dots, V_q$가 둘씩 서로소인 $\Omega$의 열린 부분집합이며, $\Omega - (V_1 \cup \dots \cup V_q)$가 $\Omega$에서 뺄 수 있는 집합이라 하자. 모든 $u, v \in \mathbf{L}^2(\Omega)$에서
   $$
   \begin{gathered}
   \langle u, v \rangle = \sum_{i=1}^{q} \langle \operatorname{res}_{V_i} u, \operatorname{res}_{V_i} v \rangle, \\
   u = \sum_{i=1}^{q} \operatorname{ext}_\Omega(\operatorname{res}_{V_i} u)
   \end{gathered}
   $$
   이다. 특히 $\lVert u \rVert^2$은 $\lVert \operatorname{res}_{V_i} u \rVert^2$의 합이다.
4. (국소성) $(V_i)_{i \in I}$가 $\Omega$의 열린 부분집합의 족이고 그 합집합이 $\Omega$라 하자. 첨수 집합 $I$는 아무 집합이다. $u, v \in \mathbf{L}^2(\Omega)$가 모든 $i \in I$에서 $\operatorname{res}_{V_i} u = \operatorname{res}_{V_i} v$이면 $u = v$이다.
5. (두 번 줄이기와 늘이기) $W \subseteq V$가 열린집합이면 $u \in \mathbf{L}^2(\Omega)$에서 $\operatorname{res}_W(\operatorname{res}_V u) = \operatorname{res}_W u$이고, $w \in \mathbf{L}^2(W)$에서 $\operatorname{ext}_\Omega(\operatorname{ext}_V w) = \operatorname{ext}_\Omega w$이다.
6. (어떤 집합 밖에서 $0$인 원소) $F \subseteq V$이고 $\Omega - F$가 열린집합이라 하자. $u \in \mathbf{L}^2(\Omega)$가 $\operatorname{res}_{\Omega - F} u = 0$이면 $u = \operatorname{ext}_\Omega(\operatorname{res}_V u)$이다.
7. (커지는 열린집합) $(V_m)$이 모든 자연수 $m$에서 $V_m \subseteq V_{m+1}$인 $\Omega$의 열린 부분집합의 열이고 그 합집합이 $\Omega$이면, 모든 $u \in \mathbf{L}^2(\Omega)$에서 $(\operatorname{ext}_\Omega(\operatorname{res}_{V_m} u))$는 $u$로 수렴하고 $(\lVert \operatorname{res}_{V_m} u \rVert)$는 $\lVert u \rVert$로 수렴한다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$ and $V \subseteq \Omega$ an open set. Both may be empty. The notations $\mathcal{R}^2(\Omega)$ and $C_c(\Omega)$ are as in the entry on square-integrable functions on an open set, and $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ are as in the entry on the space $\mathbf{L}^2$ of an open set. If $N$ is a negligible relatively closed subset of $\Omega$, the element given by $f \in \mathcal{R}^2(\Omega - N)$ is also written $J_\Omega f$. We write $\partial V$ for the boundary of $V$. The function $\varphi \in C_c(V)$ extended to $\Omega$ by $0$ is written $\widetilde{\varphi} \in C_c(\Omega)$.

1. (Restriction) There is exactly one continuous map $\operatorname{res}_V : \mathbf{L}^2(\Omega) \to \mathbf{L}^2(V)$ with
   $$
   \operatorname{res}_V(J_\Omega f) = J_V(f|_V)
   $$
   for all $f \in \mathcal{R}^2(\Omega)$. The map $\operatorname{res}_V$ is linear, and $\lVert \operatorname{res}_V u \rVert \le \lVert u \rVert$ for all $u$. If $N$ is a negligible relatively closed subset of $\Omega$ and $f \in \mathcal{R}^2(\Omega - N)$, then $\operatorname{res}_V(J_\Omega f)$ is the element of $\mathbf{L}^2(V)$ given by the restriction of $f$ to $V - N$.
2. (Extension by zero)
   - (i) There is exactly one continuous map $\operatorname{ext}_\Omega : \mathbf{L}^2(V) \to \mathbf{L}^2(\Omega)$ with $\operatorname{ext}_\Omega(J_V\varphi) = J_\Omega\widetilde{\varphi}$ for all $\varphi \in C_c(V)$. The map $\operatorname{ext}_\Omega$ is linear and preserves the inner product.
   - (ii) For all $w \in \mathbf{L}^2(V)$ and $u \in \mathbf{L}^2(\Omega)$
     $$
     \begin{gathered}
     \langle \operatorname{ext}_\Omega w, u \rangle = \langle w, \operatorname{res}_V u \rangle, \\
     \operatorname{res}_V(\operatorname{ext}_\Omega w) = w.
     \end{gathered}
     $$
     In particular $\operatorname{res}_V$ is surjective.
   - (iii) Suppose that $\partial V \cap \Omega$ is a negligible relatively closed subset of $\Omega$ and $f \in \mathcal{R}^2(V)$. Let $f_0$ be the function equal to $f$ on $V$ and to $0$ on $\Omega - (V \cup \partial V)$. Then $f_0 \in \mathcal{R}^2(\Omega - \partial V)$ and $\operatorname{ext}_\Omega(J_V f) = J_\Omega f_0$.
3. (Splitting) Let $q$ be a natural number and let $V_1, \dots, V_q$ be pairwise disjoint open subsets of $\Omega$ such that $\Omega - (V_1 \cup \dots \cup V_q)$ is a negligible relatively closed subset of $\Omega$. For all $u, v \in \mathbf{L}^2(\Omega)$
   $$
   \begin{gathered}
   \langle u, v \rangle = \sum_{i=1}^{q} \langle \operatorname{res}_{V_i} u, \operatorname{res}_{V_i} v \rangle, \\
   u = \sum_{i=1}^{q} \operatorname{ext}_\Omega(\operatorname{res}_{V_i} u).
   \end{gathered}
   $$
   In particular $\lVert u \rVert^2$ is the sum of the $\lVert \operatorname{res}_{V_i} u \rVert^2$.
4. (Locality) Let $(V_i)_{i \in I}$ be a family of open subsets of $\Omega$ whose union is $\Omega$. The index set $I$ is any set. If $u, v \in \mathbf{L}^2(\Omega)$ satisfy $\operatorname{res}_{V_i} u = \operatorname{res}_{V_i} v$ for all $i \in I$, then $u = v$.
5. (Restricting and extending twice) If $W \subseteq V$ is open, then $\operatorname{res}_W(\operatorname{res}_V u) = \operatorname{res}_W u$ for $u \in \mathbf{L}^2(\Omega)$ and $\operatorname{ext}_\Omega(\operatorname{ext}_V w) = \operatorname{ext}_\Omega w$ for $w \in \mathbf{L}^2(W)$.
6. (Elements that are $0$ outside a set) Suppose $F \subseteq V$ and $\Omega - F$ is open. If $u \in \mathbf{L}^2(\Omega)$ satisfies $\operatorname{res}_{\Omega - F} u = 0$, then $u = \operatorname{ext}_\Omega(\operatorname{res}_V u)$.
7. (Growing open sets) Let $(V_m)$ be a sequence of open subsets of $\Omega$ with $V_m \subseteq V_{m+1}$ for all natural numbers $m$, whose union is $\Omega$. Then for every $u \in \mathbf{L}^2(\Omega)$ the sequence $(\operatorname{ext}_\Omega(\operatorname{res}_{V_m} u))$ converges to $u$ and $(\lVert \operatorname{res}_{V_m} u \rVert)$ converges to $\lVert u \rVert$.
:::

## 직관

함수는 정의역을 줄이면 그대로 작은 집합 위의 함수가 됩니다. $\mathbf{L}^2(\Omega)$의 원소는 함수가 아니므로 "작은 집합으로 줄인다"는 말부터 정해야 합니다. 함수가 주는 원소에서는 함수를 줄이면 되고, 나머지 원소는 그런 원소들의 극한이며, 줄이는 일은 노름을 키우지 않으므로 극한으로 넘어갑니다.

반대 방향은 바깥을 $0$으로 채우는 일입니다. 두 작용소는 서로 짝을 이룹니다. $w$를 늘려서 $u$와 견주는 것은 $u$를 줄여서 $w$와 견주는 것과 같습니다. 연속함수를 $0$으로 늘리면 가장자리에서 끊어질 수 있지만, $\mathbf{L}^2$는 끊어진 것을 문제 삼지 않습니다.

(4)는 어떤 원소가 $0$인지를 작은 동네마다 따로 확인해도 된다고 말합니다. 시험해 보는 함수 $\varphi$를 작은 동네에서만 $0$이 아닌 조각의 합으로 쪼갤 수 있기 때문입니다.

## 증명

:::idea
모두 $C_c(\Omega)$의 원소에서 확인하고 조밀성으로 넘긴다. (4)는 $\varphi$를 매끄러운 단위분할로 쪼갠다. (6)은 (4)를 두 열린집합 $V$와 $\Omega - F$에 쓴다.
:::

:::hint
(2)의 (iii)에서 $\Omega - \partial V$는 서로소인 두 열린집합 $V$와 $\Omega - (V \cup \partial V)$의 합집합이다. 이 합집합에 포함되는 닫힌 상자는 둘 가운데 하나에만 든다.
:::

:::hint
(6)에서 $\varphi \in C_c(\Omega - F)$에 대하여 $\varphi|_V$는 $C_c(V)$의 원소가 아닐 수 있다. 그러나 $F$의 둘레에서 $0$인 $C_c(V)$의 원소로 어림할 수 있다.
:::

:::proof
𝐋² 공간의 번호를 "공간 (1)", 제곱적분가능한 함수의 번호를 "제곱 (1)", 열린집합 위의 적분의 번호를 "적분 (1)"처럼 적는다.

**(1).** $\varphi \in C_c(\Omega)$를 $J_V(\varphi|_V)$로 보내는 사상은 선형이고, 제곱 (6)의 (i)에 의해 노름을 키우지 않는다. [[completion-of-an-inner-product-space|내적공간의 완비화]]의 (3)에 의해 이것은 작용소 노름이 $1$ 이하인 유계 작용소 $\operatorname{res}_V$로 하나뿐인 방법으로 늘어난다. 이제 $N$이 $\Omega$에서 뺄 수 있는 집합이고($N = \emptyset$이어도 된다) $f \in \mathcal{R}^2(\Omega - N)$, $\varepsilon > 0$이라 하자. 제곱 (3)에 의해 $\lVert f - \psi \rVert_{\Omega - N} < \varepsilon$인 $\psi \in C_c(\Omega - N)$이 있고, $\psi$를 $\Omega$까지 $0$으로 늘인 $\widetilde{\psi}$는 $C_c(\Omega)$의 원소이며 공간 (3)의 (ii)에 의해 $J_\Omega\psi = J_\Omega\widetilde{\psi}$이다. 그래서 $\operatorname{res}_V(J_\Omega\psi) = J_V(\widetilde{\psi}|_V)$이고, 다시 공간 (3)의 (ii)에 의해 이것은 $\psi|_{V - N}$이 주는 원소이다. $\operatorname{res}_V(J_\Omega f)$와 이 원소의 거리는 $\varepsilon$보다 작고, $f|_{V - N}$이 주는 원소와 이 원소의 거리도 제곱 (6)의 (i)에 의해 $\varepsilon$보다 작다. $\varepsilon$은 아무 양수이므로 둘은 같다. $N = \emptyset$이면 처음 식이다.

**(2).** (i) $\varphi, \psi \in C_c(V)$가 콤팩트 집합 $K \subseteq V$ 밖에서 $0$이라 하자. 적분 (1)의 (ii)에 의해 $K \subseteq E$인 $E \in \mathcal{K}(V)$가 있고, 적분 (5)의 (ii)에 의해 $\int_\Omega \widetilde{\varphi}\widetilde{\psi} = \int_E \varphi\psi = \int_V \varphi\psi$이다. 따라서 $\varphi$를 $J_\Omega\widetilde{\varphi}$로 보내는 선형사상은 내적을 보존하고, 내적공간의 완비화의 (3)에 의해 하나뿐인 방법으로 늘어난다. 내적이 연속이므로 늘어난 사상도 내적을 보존한다.

(ii) $w = J_V\varphi$, $u = J_\Omega\psi$이면($\varphi \in C_c(V)$, $\psi \in C_c(\Omega)$) 위와 같이 두 쪽이 모두 $\int_V \varphi\psi$이다. 두 쪽은 $w$와 $u$에 대하여 각각 연속이므로 모든 $w$, $u$에서 같다. 또 $\operatorname{res}_V(J_\Omega\widetilde{\varphi}) = J_V\varphi$이므로 $\operatorname{res}_V \circ \operatorname{ext}_\Omega$는 조밀한 부분집합에서 항등사상과 같고, 연속이므로 항등사상이다.

(iii) $V$는 열린집합이므로 $V \cap \partial V = \emptyset$이고, $V \cup \partial V$는 $V$의 폐포이다. 그래서 $\Omega - \partial V$는 서로소인 열린집합 $V$와 $V' = \Omega - (V \cup \partial V)$의 합집합이다. $\Omega - \partial V$에 포함되는 닫힌 상자는 볼록집합이므로 [[polygonal-connectedness-of-open-sets|열린집합의 꺾은선 연결]]의 (2)에 의해 연결이고, 따라서 둘 가운데 하나에 포함된다. 그러므로 $f_0$은 $\Omega - \partial V$에서 상자마다 적분가능하고, 적분 (5)의 (iii)에 의해 $\int_{\Omega - \partial V} f_0^2 = \int_V f^2 < \infty$이다. $\varphi \in C_c(V)$이면 $\widetilde{\varphi}$의 제한은 $\varphi$에서 같은 방법으로 만든 함수이므로 $\lVert J_\Omega f_0 - J_\Omega\widetilde{\varphi} \rVert = \lVert f - \varphi \rVert_V$이고, $\lVert \operatorname{ext}_\Omega(J_V f) - J_\Omega\widetilde{\varphi} \rVert = \lVert f - \varphi \rVert_V$이다. 제곱 (3)에 의해 이 수를 얼마든지 작게 할 수 있으므로 두 원소는 같다.

**(3).** $u = J_\Omega f$, $v = J_\Omega g$이고 $f, g \in C_c(\Omega)$라 하자. 적분 (6)의 (ii)에 의해 $\int_\Omega fg$는 $V_1 \cup \dots \cup V_q$ 위의 적분과 같고, 적분 (5)의 (iii)을 되풀이하면 그것은 $V_i$ 위의 적분의 합이다. 곧 첫째 식이 성립한다. 두 쪽은 $u$, $v$에 대하여 연속이므로 첫째 식은 모든 $u$, $v$에서 성립한다. (2)의 (ii)에 의해 오른쪽은 $\langle \sum_{i=1}^{q} \operatorname{ext}_\Omega(\operatorname{res}_{V_i} u), v \rangle$이고, $v$는 아무 원소이므로 둘째 식을 얻는다.

**(4).** $u - v$를 생각하여 $v = 0$이라 해도 된다. $\varphi \in C_c(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $K = \emptyset$이면 $\varphi = 0$이다. $K \ne \emptyset$이면 $K$는 유한 개의 $V_{i_1}, \dots, V_{i_q}$의 합집합에 포함된다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)의 $\chi_1, \dots, \chi_q$와 콤팩트 집합 $C_l \subseteq V_{i_l}$을 잡으면, $K$ 위에서 $\chi_1 + \dots + \chi_q = 1$이므로 $\varphi = \sum_{l=1}^{q} \chi_l\varphi$이다. $\chi_l\varphi$는 $V_{i_l}$에 포함되는 콤팩트 집합 $C_l \cap K$ 밖에서 $0$이므로 $V_{i_l}$로 제한한 함수 $\varphi_l \in C_c(V_{i_l})$을 $0$으로 늘인 것이다. (2)에 의해
$$
\langle u, J_\Omega\varphi \rangle = \sum_{l=1}^{q} \langle \operatorname{res}_{V_{i_l}} u, J_{V_{i_l}}\varphi_l \rangle = 0
$$
이다. $J_\Omega(C_c(\Omega))$는 조밀하므로 $u = 0$이다.

**(5).** 첫째 식은 $u = J_\Omega f$, $f \in C_c(\Omega)$일 때 두 쪽이 모두 $J_W(f|_W)$이고, 둘째 식은 $w = J_W\varphi$, $\varphi \in C_c(W)$일 때 두 쪽이 모두 $\varphi$를 $\Omega$까지 $0$으로 늘인 함수가 주는 원소이다. 네 작용소의 합성이 모두 연속이므로 조밀성에서 나온다.

**(6).** $u' = \operatorname{ext}_\Omega(\operatorname{res}_V u)$라 하자. $\Omega = V \cup (\Omega - F)$이므로 (4)에 의해 두 열린집합에서 $u$와 $u'$의 제한이 같음을 보이면 된다. $V$에서는 (2)의 (ii)이다. $\Omega - F$에서는 $u$의 제한이 $0$이므로, 모든 $\varphi \in C_c(\Omega - F)$에서 $\langle u', J_\Omega\widetilde{\varphi} \rangle = 0$임을 보이면 된다. 여기서 $\widetilde{\varphi}$는 $\varphi$를 $\Omega$까지 $0$으로 늘인 함수이다. $\widetilde{\varphi}$가 콤팩트 집합 $K \subseteq \Omega - F$ 밖에서 $0$이라 하고, 매끄러운 범프 함수와 유한 단위분할의 (4)에 의해 $K$에서 $1$이고 콤팩트 집합 $K' \subseteq \Omega - F$ 밖에서 $0$인 매끄러운 함수 $\eta : \mathbb{R}^n \to [0, 1]$을 잡는다. $\psi \in C_c(V)$이면 $\eta\psi$는 $V - F$에 포함되는 콤팩트 집합 밖에서 $0$이므로, (2)와 (5)에 의해 $\langle \operatorname{res}_V u, J_V(\eta\psi) \rangle$는 $\operatorname{res}_{V - F} u = 0$과의 내적이 되어 $0$이다. $\eta\widetilde{\varphi} = \widetilde{\varphi}$이므로
$$
\begin{aligned}
&|\langle u', J_\Omega\widetilde{\varphi} \rangle| = |\langle \operatorname{res}_V u, J_V(\widetilde{\varphi}|_V) \rangle| \\
&\quad = |\langle \operatorname{res}_V u, J_V(\eta(\widetilde{\varphi}|_V - \psi)) \rangle| \\
&\quad \le \lVert u \rVert\, \lVert \widetilde{\varphi}|_V - \psi \rVert_V
\end{aligned}
$$
이다. 제곱 (3)에 의해 오른쪽을 얼마든지 작게 하는 $\psi$가 있으므로 왼쪽은 $0$이다.

**(7).** $\varepsilon > 0$이라 하고 $\lVert u - J_\Omega\varphi \rVert < \varepsilon$인 $\varphi \in C_c(\Omega)$를 잡자. $\varphi$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이면, $(V_m)$은 커지는 열린집합의 열이므로 어떤 $M$이 있어 $m \ge M$인 모든 $m$에서 $K \subseteq V_m$이다. 이때 $\operatorname{ext}_\Omega(\operatorname{res}_{V_m} J_\Omega\varphi) = J_\Omega\varphi$이다. $\operatorname{ext}_\Omega \circ \operatorname{res}_{V_m}$은 노름을 키우지 않으므로 $\lVert u - \operatorname{ext}_\Omega(\operatorname{res}_{V_m} u) \rVert < 2\varepsilon$이다. $\operatorname{ext}_\Omega$는 노름을 지키므로 노름의 수렴도 나온다.
:::

## 예시와 반례

:::example[원판과 그 바깥]
$\Omega \subseteq \mathbb{R}^2$가 닫힌 원판 $C(p, r)$를 포함하는 열린집합이라 하고 $V_1 = B(p, r)$, $V_2 = \Omega - C(p, r)$라 합시다. 둘은 서로소인 열린집합이고 남는 원 $\lVert x - p \rVert = r$은 부피가 $0$이므로 (3)에 의해
$$
\lVert u \rVert^2 = \lVert \operatorname{res}_{V_1} u \rVert^2 + \lVert \operatorname{res}_{V_2} u \rVert^2
$$
입니다. $\Omega$가 유계이고 $u = J_\Omega 1$이면 오른쪽의 첫 항은 원판의 넓이 $\pi r^2$입니다.
:::

:::example[상수함수를 늘이기]
$\Omega = (-1, 1)$, $V = (0, 1)$이면 $\partial V \cap \Omega = \{0\}$입니다. (2)의 (iii)에 의해 $\operatorname{ext}_\Omega(J_V 1)$은 $x > 0$에서 $1$이고 $x < 0$에서 $0$인 함수가 주는 원소입니다. 연속함수 $1$을 늘렸지만 그 결과는 어떤 연속함수도 주지 않습니다. 연속함수 $f$가 같은 원소를 준다면 공간 항목의 (2)의 (iii)에 의해 $f$는 $(0, 1)$에서 $1$, $(-1, 0)$에서 $0$이어야 하기 때문입니다.
:::

:::counterexample[벽이 두꺼우면 나누어지지 않는다]
$\Omega = (0, 3)$, $V_1 = (0, 1)$, $V_2 = (2, 3)$이면 남는 집합 $[1, 2]$는 뺄 수 있는 집합이 아닙니다. $u = J_\Omega 1$에서 $\lVert u \rVert^2 = 3$이지만 두 조각의 노름의 제곱의 합은 $2$입니다. (3)에서 남는 집합의 부피가 $0$이라는 가정이 필요합니다.
:::

:::counterexample[덮지 못하면 국소성이 없다]
$\Omega = (0, 2)$에서 $V_1 = (0, 1)$ 하나만으로는 $\Omega$를 덮지 못합니다. $(1, 2)$의 콤팩트 집합 밖에서 $0$이고 $0$이 아닌 연속함수 $\varphi$가 주는 원소는 $\operatorname{res}_{V_1} J_\Omega\varphi = 0$이지만 $0$이 아닙니다.
:::

## 확인 질문

:::check[$V = \emptyset$이거나 $V = \Omega$이면 $\operatorname{res}_V$와 $\operatorname{ext}_\Omega$는 무엇인가?]
$V = \emptyset$이면 $\mathbf{L}^2(V) = \{0\}$이므로 둘 다 영사상입니다. $V = \Omega$이면 둘 다 항등사상입니다.
:::

:::check[$\operatorname{ext}_\Omega(\operatorname{res}_V u) = u$가 모든 $u \in \mathbf{L}^2(\Omega)$에서 성립하는 것은 언제인가?]
$\Omega - V$가 비퇴화 닫힌 상자를 포함하면 성립하지 않습니다. 그 상자의 안쪽에 콤팩트 집합 밖에서 $0$이고 $0$이 아닌 연속함수를 두면 제한이 $0$이기 때문입니다. $\Omega - V$가 뺄 수 있는 집합이면 (3)에서 $q = 1$로 두어 성립합니다. 일반적으로 $\operatorname{ext}_\Omega \circ \operatorname{res}_V$는 상이 $\operatorname{ext}_\Omega(\mathbf{L}^2(V))$인 직교사영입니다.
:::
