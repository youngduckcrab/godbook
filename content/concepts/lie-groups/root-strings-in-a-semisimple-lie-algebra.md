---
title: 반단순 리 대수의 근열
title_en: Root Strings in a Semisimple Lie Algebra
aliases: [반단순 리 대수의 근의 사슬, 근의 반사, 근 공간의 괄호, root string, root strings and brackets of root spaces]
kind: theorem
field: lie-groups
msc: ["17B22", "17B20", "17B10"]
level: undergrad
summary: 복소 반단순 리 대수의 근 β 를 지나 근 α 의 정수배만큼 옮긴 것 가운데 근인 것은 끊어지지 않고 이어지며, 양쪽으로 가는 걸음 수의 차가 β(h_α)이다. 이 열은 α 가 정하는 반사로 뒤집히고, 합이 근이면 두 근 공간의 괄호는 합의 근 공간 전체이다.
requires: [dimension-over-a-field, complex-field, finite-set, lie-algebra, direct-sum-of-lie-algebras, ideals-and-centralizers-in-a-lie-algebra, representation-of-a-lie-algebra, irreducible-representations-of-sl2, radical-of-a-lie-algebra, irreducible-linear-lie-algebra, toral-subalgebra, centralizer-of-a-maximal-toral-subalgebra, root-space-decomposition, sl2-triple-of-a-root, root-spaces-are-one-dimensional]
proof: full
sources:
  - ref: geck-lie-algebras-and-chevalley-groups
    loc: "Chapter 2, 2.2 Lie algebras of Cartan–Killing type, Remark 2.2.15, p.59–61, Exercise 2.2.18, p.62; 2.3 The Weyl group, Example 2.3.9, p.68; 2.6 The structure constants N_{α,β}, Lemma 2.6.2, p.91–92"
    checked: original
    note: "Remark 2.2.15 의 (a)가 (1)의 (ii), (b)가 (2), (c)가 (5), (c′)이 (3)의 바탕이다. 출처는 여기서 단순근 α_i 방향의 열에 대해 적고, Lemma 2.6.2 에서 바일 군으로 옮겨 모든 근 α 방향의 열로 넓힌다. 이 항목은 처음부터 모든 근 α 에 대해 적는다. 출처는 p 와 q 를 β 에서 이어지는 근만 보고 정하고, 그것이 가장 큰 n 과 같다는 것을 Exercise 2.2.18 로 남긴다. 이 항목은 가장 큰 정수와 가장 작은 정수로 정하고, α 와 −α 두 방향에서 만든 부분표현을 견주어 열이 끊어지지 않는다는 것과 (1)의 (ii)를 함께 얻는다. Example 2.3.9 의 양근 (1, 0), (0, 1), (1, 1), (1, 2) 는 예 '항이 세 개인 근열' 의 리 대수와 형이 같은 심플렉틱 리 대수의 것이다."
  - ref: etingof-lie-groups
    loc: "19절 Structure of semisimple Lie algebras, 19.4 Root decomposition, Theorem 19.19 의 (iii), (iv)와 그 증명, p.98; 20절, 20.3 Root systems of classical Lie algebras, Example 20.12, p.103"
    checked: original
    note: "(iii)이 (2), (iv)가 (4)이다. 출처의 (iii)의 증명은 근 공간의 원소에 e_α 나 f_α 를 |β(h_α)| 번 쓰는 것이고, (iv)의 증명은 h_α 의 고유공간이 모두 1차원이고 고윳값의 홀짝이 같다는 것이다. 예 '항이 세 개인 근열' 의 4차 행렬들은 Example 20.12 의 심플렉틱 리 대수에서 n = 2 로 둔 것과 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$L$이 $\mathbb{C}$ 위의 [[dimension-over-a-field|유한차원]] [[lie-algebra|리 대수]]이고 [[radical-of-a-lie-algebra|반단순]]이며, $\mathfrak{t}$가 $L$의 [[toral-subalgebra|극대 토랄 부분대수]]라 하자. 근의 집합 $\Phi$와 근 공간 $L_\alpha$는 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], $h_\alpha$와 $\mathfrak{sl}_2$-삼중은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], 부분공간의 괄호 $[U, W]$는 [[ideals-and-centralizers-in-a-lie-algebra|아이디얼의 연산과 중심화·정규화 부분 리 대수]], 표현과 부분표현, 표현으로서의 동형은 [[representation-of-a-lie-algebra|리 대수의 표현]], $\mathcal{V}_m$은 [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 것이다. 정수를 복소수 자리에 쓰면 [[complex-field|복소수체]]의 (3)의 약속으로 읽는다. $\alpha, \beta \in \Phi$라 하자. $\beta(h_\alpha)$는 정수이다. 다음이 성립한다.

1. (근열) $\beta \ne \alpha$이고 $\beta \ne -\alpha$라 하자.
   - (i) 정수 $p, q \ge 0$이 정확히 한 쌍 있어, 정수 $k$에 대하여 $\beta + k\alpha \in \Phi$인 것은 정확히 $-q \le k \le p$일 때이다. 근의 열
     $$
     \beta - q\alpha,\, \dots,\, \beta,\, \dots,\, \beta + p\alpha
     $$
     를 $\beta$를 지나는 $\alpha$-**근열**(root string)이라 한다. 모든 정수 $k$에서 $\beta + k\alpha \ne 0$이다.
   - (ii) $\beta(h_\alpha) = q - p$이다.
   - (iii) $\beta(h_\alpha) < 0$이면 $\beta + \alpha \in \Phi$이고, $\beta(h_\alpha) > 0$이면 $\beta - \alpha \in \Phi$이다. $\beta - \alpha \notin \Phi$이면 $\beta(h_\alpha) = -p \le 0$이다.
2. (반사) $\beta - \beta(h_\alpha)\alpha \in \Phi$이다. $\beta = \alpha$이거나 $\beta = -\alpha$여도 된다. $\beta \ne \alpha$, $\beta \ne -\alpha$이면, $\gamma$를 $\gamma - \gamma(h_\alpha)\alpha$로 보내는 함수는 $-q \le k \le p$에서 $\beta + k\alpha$를 $\beta + (p - q - k)\alpha$로 보낸다. 곧 근열의 순서를 뒤집는다.
3. (근 공간의 괄호) $\beta = \alpha$이거나 $\beta = -\alpha$여도 된다.
   - (i) $\alpha + \beta \in \Phi$이면 $[L_\alpha, L_\beta] = L_{\alpha + \beta}$이고, $x \in L_\alpha$, $y \in L_\beta$가 모두 $0_L$이 아니면 $[x, y] \ne 0_L$이다.
   - (ii) $\beta = -\alpha$이면 $[L_\alpha, L_\beta] = \operatorname{span}_{\mathbb{C}}(h_\alpha)$이다.
   - (iii) 그 밖의 경우, 곧 $\alpha + \beta \notin \Phi$이고 $\alpha + \beta \ne 0$이면 $[L_\alpha, L_\beta] = \{0_L\}$이다.

(4)와 (5)에서는 $\beta \ne \alpha$, $\beta \ne -\alpha$이고 $p$, $q$는 (1)의 것이며, $e_\alpha, h_\alpha, f_\alpha$는 $\alpha$의 $\mathfrak{sl}_2$-삼중이다.

4. (근열의 표현) 근열의 근 공간의 합
   $$
   \begin{aligned}
   V &= L_{\beta - q\alpha} + \cdots \\
   &\quad + L_{\beta + p\alpha}
   \end{aligned}
   $$
   는 $\operatorname{ad}(e_\alpha)$, $\operatorname{ad}(h_\alpha)$, $\operatorname{ad}(f_\alpha)$에 대하여 불변인 $p + q + 1$차원 부분공간이다. $\psi : \mathfrak{sl}_2(\mathbb{C}) \to L$이 근마다 있는 sl₂-삼중의 (4)의 준동형이면, $V$는 표현 $\operatorname{ad} \circ \psi$의 부분표현으로서 $\mathcal{V}_{p+q}$와 동형이다. 따라서 기약 표현이다.
5. (괄호의 계수) 모든 $x \in L_\beta$에서
   $$
   \begin{aligned}
   [f_\alpha, [e_\alpha, x]] &= p(q + 1)x, \\
   [e_\alpha, [f_\alpha, x]] &= q(p + 1)x
   \end{aligned}
   $$
   이다.
:::

:::english
Let $L$ be a finite-dimensional semisimple Lie algebra over $\mathbb{C}$ and let $\mathfrak{t}$ be a maximal toral subalgebra of $L$. Let $\Phi$ and $L_\alpha$ be the set of roots and the root spaces, let $h_\alpha$ and $\mathfrak{sl}_2$-triples be as defined for a root, and let $\mathcal{V}_m$ be the standard model of the irreducible representation of $\mathfrak{sl}_2(\mathbb{C})$. Integers written where a complex number is expected are read by the convention for the complex field. Let $\alpha, \beta \in \Phi$. The number $\beta(h_\alpha)$ is an integer. The following hold.

1. (Root strings) Suppose $\beta \ne \alpha$ and $\beta \ne -\alpha$.
   - (i) There is exactly one pair of integers $p, q \ge 0$ such that, for an integer $k$, we have $\beta + k\alpha \in \Phi$ exactly when $-q \le k \le p$. The sequence of roots
     $$
     \beta - q\alpha,\, \dots,\, \beta,\, \dots,\, \beta + p\alpha
     $$
     is called the $\alpha$-**root string** through $\beta$. For every integer $k$ we have $\beta + k\alpha \ne 0$.
   - (ii) $\beta(h_\alpha) = q - p$.
   - (iii) If $\beta(h_\alpha) < 0$ then $\beta + \alpha \in \Phi$, and if $\beta(h_\alpha) > 0$ then $\beta - \alpha \in \Phi$. If $\beta - \alpha \notin \Phi$ then $\beta(h_\alpha) = -p \le 0$.
2. (Reflections) $\beta - \beta(h_\alpha)\alpha \in \Phi$. The cases $\beta = \alpha$ and $\beta = -\alpha$ are allowed. If $\beta \ne \alpha$ and $\beta \ne -\alpha$, then the function sending $\gamma$ to $\gamma - \gamma(h_\alpha)\alpha$ sends $\beta + k\alpha$ to $\beta + (p - q - k)\alpha$ for $-q \le k \le p$. That is, it reverses the root string.
3. (Brackets of root spaces) The cases $\beta = \alpha$ and $\beta = -\alpha$ are allowed.
   - (i) If $\alpha + \beta \in \Phi$, then $[L_\alpha, L_\beta] = L_{\alpha + \beta}$, and $[x, y] \ne 0_L$ whenever $x \in L_\alpha$, $y \in L_\beta$ are both nonzero.
   - (ii) If $\beta = -\alpha$, then $[L_\alpha, L_\beta] = \operatorname{span}_{\mathbb{C}}(h_\alpha)$.
   - (iii) In the remaining case, that is, if $\alpha + \beta \notin \Phi$ and $\alpha + \beta \ne 0$, we have $[L_\alpha, L_\beta] = \{0_L\}$.

In (4) and (5) we suppose $\beta \ne \alpha$, $\beta \ne -\alpha$, take $p$, $q$ from (1), and let $e_\alpha, h_\alpha, f_\alpha$ be an $\mathfrak{sl}_2$-triple of $\alpha$.

4. (The representation of a root string) The sum of the root spaces of the string,
   $$
   \begin{aligned}
   V &= L_{\beta - q\alpha} + \cdots \\
   &\quad + L_{\beta + p\alpha},
   \end{aligned}
   $$
   is a $(p + q + 1)$-dimensional subspace invariant under $\operatorname{ad}(e_\alpha)$, $\operatorname{ad}(h_\alpha)$ and $\operatorname{ad}(f_\alpha)$. If $\psi : \mathfrak{sl}_2(\mathbb{C}) \to L$ is the homomorphism sending $H$, $X$, $Y$ to $h_\alpha$, $e_\alpha$, $f_\alpha$, then $V$, as a subrepresentation of $\operatorname{ad} \circ \psi$, is isomorphic to $\mathcal{V}_{p+q}$. Hence it is irreducible.
5. (Coefficients of brackets) For all $x \in L_\beta$,
   $$
   \begin{aligned}
   [f_\alpha, [e_\alpha, x]] &= p(q + 1)x, \\
   [e_\alpha, [f_\alpha, x]] &= q(p + 1)x.
   \end{aligned}
   $$
:::

## 직관

근 $\beta$에서 출발해 $\alpha$ 방향으로 한 걸음씩 걸어 봅시다. $\operatorname{ad}(e_\alpha)$는 $L_\beta$의 원소를 $L_{\beta + \alpha}$로 보내고, $\operatorname{ad}(f_\alpha)$는 $L_{\beta - \alpha}$로 보냅니다. 근이 유한 개이므로 양쪽 모두 언젠가 멈춥니다. 앞으로 갈 수 있는 걸음 수가 $p$, 뒤로 갈 수 있는 걸음 수가 $q$입니다.

이 걸음은 $\mathfrak{sl}_2(\mathbb{C})$의 기약 표현에서 고윳값을 $2$씩 올리고 내리던 사다리와 같은 것입니다. 사다리의 고윳값은 $0$에 대하여 대칭입니다. 맨 위의 값은 $\beta(h_\alpha) + 2p$이고 맨 아래의 값은 $\beta(h_\alpha) - 2q$이므로, 둘이 부호만 다르다는 것이 곧 $\beta(h_\alpha) = q - p$입니다. 근을 하나도 더 계산하지 않고, 정수 하나로 양쪽 걸음 수의 차를 압니다.

대칭인 사다리를 위아래로 뒤집는 것이 (2)의 반사입니다. 어느 근에서 출발하든 반사한 자리에 다시 근이 있습니다. 근의 집합이 이렇게 많은 대칭을 가진다는 것이 분류의 열쇠가 됩니다.

(3)은 분해에서 "포함된다"고만 했던 것을 "같다"로 바꿉니다. 이제 근의 덧셈표만 보면 어느 괄호가 $0$이고 어느 괄호가 $0$이 아닌지 압니다. (5)는 한 걸음 갔다가 돌아올 때 붙는 계수를 알려 줍니다.

## 증명

:::idea
$\beta + k\alpha$가 근인 $k$의 최댓값 $p$와 최솟값 $-q$를 잡는다. 맨 위의 근 공간에서 $f_\alpha$로 내려오면 $\mathfrak{sl}_2$의 표준 모형이 생기고, 거기에 나온 $k$는 모두 근열에 든다. 맨 아래에서 $e_\alpha$로 올라가도 마찬가지이다. 두 결과를 견주면 $\beta(h_\alpha) = q - p$이고 빈 곳이 없다.
:::

:::hint
$0 \ne v \in L_{\beta + p\alpha}$이면 $[e_\alpha, v] = 0_L$이고 $[h_\alpha, v] = (\beta(h_\alpha) + 2p)v$이다.
:::

:::hint
맨 아래에서는 $-\alpha$의 $\mathfrak{sl}_2$-삼중 $f_\alpha, -h_\alpha, e_\alpha$를 쓴다.
:::

:::hint
근 공간이 $1$차원이므로, 표준 모형의 $0$이 아닌 벡터 하나가 근 공간 전체를 생성한다.
:::

:::proof
"분해의 (n)"은 [[root-space-decomposition|반단순 리 대수의 근 공간 분해]], "삼중의 (n)"은 [[sl2-triple-of-a-root|근마다 있는 sl₂-삼중]], "일차원의 (n)"은 [[root-spaces-are-one-dimensional|근 공간은 1차원이다]], "기약의 (n)"은 [[irreducible-representations-of-sl2|sl₂(ℂ)의 기약 표현]]의 (n)이다. $\beta(h_\alpha)$가 정수라는 것은 삼중의 (5)이다. $c = \beta(h_\alpha)$라 하자.

**준비.** $\beta \ne \alpha$, $\beta \ne -\alpha$라 하자. 일차원의 (2)에 의해 $\alpha, \beta$는 일차독립이므로 모든 정수 $k$에서 $\beta + k\alpha \ne 0$이고, $\beta + k\alpha$는 서로 다르다. $K = \{k \in \mathbb{Z} : \beta + k\alpha \in \Phi\}$라 하자. $\Phi$는 유한집합이고 $0 \in K$이므로 $K$는 공집합이 아닌 유한집합이다. $K$의 가장 큰 원소를 $p$, 가장 작은 원소를 $-q$라 하면 $p, q \ge 0$이다. $k \notin K$이면 $L_{\beta + k\alpha} = \{0_L\}$이다. $\alpha(h_\alpha) = 2$이므로 $x \in L_{\beta + k\alpha}$이면 $[h_\alpha, x] = (c + 2k)x$이다. $\alpha$의 $\mathfrak{sl}_2$-삼중 $e_\alpha, h_\alpha, f_\alpha$와 삼중의 (4)의 $\psi$를 잡는다.

*위에서 내려오기.* $w_0 \in L_{\beta + p\alpha}$, $w_0 \ne 0_L$이라 하고 $w_{i+1} = [f_\alpha, w_i]$라 하자. $[e_\alpha, w_0] \in L_{\beta + (p+1)\alpha} = \{0_L\}$이고 $[h_\alpha, w_0] = (c + 2p)w_0$이므로, 기약의 (4)를 표현 $\operatorname{ad} \circ \psi$에 쓰면 $m = c + 2p$는 $0$ 이상인 정수이고, $U = \operatorname{span}_{\mathbb{C}}(w_0, \dots, w_m)$은 $\operatorname{ad} \circ \psi$의 부분표현으로서 $u_i$를 $w_i$로 보내는 사상에 의해 $\mathcal{V}_m$과 동형이다. 특히 $0 \le i \le m$이면 $w_i \ne 0_L$이다. 분해의 (2)에 의해 $w_i \in L_{\beta + (p - i)\alpha}$이므로
$$
-p - c \le k \le p \ \text{이면} \ k \in K
$$
이다. $-q$는 $K$의 가장 작은 원소이므로 $-q \le -p - c$, 곧 $c \le q - p$이다.

*아래에서 올라가기.* $v_0 \in L_{\beta - q\alpha}$, $v_0 \ne 0_L$이라 하고 $v_{i+1} = [e_\alpha, v_i]$라 하자. $f_\alpha, -h_\alpha, e_\alpha$는 $-\alpha$의 $\mathfrak{sl}_2$-삼중이고(삼중의 (3)), $[f_\alpha, v_0] \in L_{\beta - (q+1)\alpha} = \{0_L\}$이며 $[-h_\alpha, v_0] = (2q - c)v_0$이다. 이 삼중에 기약의 (4)를 쓰면 $2q - c$는 $0$ 이상인 정수이고, $0 \le i \le 2q - c$이면 $v_i \ne 0_L$이다. $v_i \in L_{\beta + (-q + i)\alpha}$이므로 $q - c \in K$이다. $p$는 $K$의 가장 큰 원소이므로 $q - c \le p$, 곧 $c \ge q - p$이다.

**1의 증명.** 두 부등식에서 $c = q - p$이고, 이것이 (ii)이다. 그러면 $-p - c = -q$이므로 위에서 내려오기의 결과는 $-q \le k \le p$인 모든 정수 $k$가 $K$에 든다는 것이다. $p$와 $-q$의 뜻에 의해 $K$에는 다른 정수가 없다. $p$, $-q$는 $K$의 최댓값과 최솟값이므로 하나씩으로 정해진다. (iii) $c < 0$이면 $p > q \ge 0$이므로 $1 \in K$이고, $c > 0$이면 $q > p \ge 0$이므로 $-1 \in K$이다. $-1 \notin K$이면 $q = 0$이고 $c = -p$이다.

**2의 증명.** $\beta \ne \alpha$, $\beta \ne -\alpha$라 하자. $\gamma = \beta + k\alpha$이면 $\gamma(h_\alpha) = c + 2k$이므로 $\gamma - \gamma(h_\alpha)\alpha = \beta + (-c - k)\alpha = \beta + (p - q - k)\alpha$이다. $-q \le k \le p$이면 $-q \le p - q - k \le p$이므로 이것은 근열의 항이다. $k = 0$으로 두면 $\beta - \beta(h_\alpha)\alpha \in \Phi$이다. $\beta = \alpha$이면 $\alpha - 2\alpha = -\alpha \in \Phi$이고, $\beta = -\alpha$이면 $-\alpha + 2\alpha = \alpha \in \Phi$이다.

**4의 증명.** (1)에 의해 $m = c + 2p = p + q$이다. $0 \le i \le p + q$이면 $w_i$는 $0_L$이 아닌 $L_{\beta + (p - i)\alpha}$의 원소이고, 이 근 공간은 $1$차원이므로(일차원의 (1)) $w_i$로 생성된다. 따라서 $V = U$이다. $U$는 $\mathcal{V}_{p+q}$와 동형인 부분표현이고 차원은 $p + q + 1$이다. $\mathcal{V}_{p+q}$는 기약 표현이고(기약의 (2)), 기약 표현과 동형인 표현은 기약 표현이다(리 대수의 표현의 (5)의 (iii)).

**5의 증명.** $L_\beta = \operatorname{span}_{\mathbb{C}}(w_p)$이므로 $x = w_p$일 때만 보면 된다. $u_i$를 $w_i$로 보내는 사상은 얽힘 사상이므로 $1 \le i \le m$이면 $[e_\alpha, w_i] = i(m - i + 1)w_{i-1}$이고, $[f_\alpha, w_m] = 0_L$이다. $p \ge 1$이면 $m - p + 1 = q + 1$이므로
$$
\begin{aligned}
[f_\alpha, [e_\alpha, w_p]] &= p(q + 1)[f_\alpha, w_{p-1}] \\
&= p(q + 1)w_p
\end{aligned}
$$
이고, $p = 0$이면 $[e_\alpha, w_0] = 0_L$이므로 두 쪽이 모두 $0_L$이다. $q \ge 1$이면 $p + 1 \le m$이므로 $[e_\alpha, [f_\alpha, w_p]] = [e_\alpha, w_{p+1}] = (p + 1)(m - p)w_p = q(p + 1)w_p$이고, $q = 0$이면 $p = m$이고 $[f_\alpha, w_m] = 0_L$이므로 두 쪽이 모두 $0_L$이다.

**3의 증명.** (ii)는 삼중의 (2)의 (iii)이고 (iii)은 분해의 (2)이다. (i)에서 $\alpha + \beta \in \Phi$라 하자. $\alpha + \alpha = 2\alpha \notin \Phi$이고(일차원의 (1)) $\alpha + (-\alpha) = 0 \notin \Phi$이므로 $\beta \ne \alpha$, $\beta \ne -\alpha$이고, $1 \in K$이므로 $p \ge 1$이다. $x \in L_\alpha$, $y \in L_\beta$가 모두 $0_L$이 아니라 하자. $e_\alpha = x$인 $\mathfrak{sl}_2$-삼중을 잡으면(삼중의 (3)) (5)에 의해 $[f_\alpha, [x, y]] = p(q + 1)y \ne 0_L$이므로 $[x, y] \ne 0_L$이다. $[x, y] \in L_{\alpha + \beta}$이고 $L_{\alpha + \beta}$는 $1$차원이므로 $[L_\alpha, L_\beta] = L_{\alpha + \beta}$이다.
:::

## 예시와 반례

:::example[$\mathfrak{sl}_3(\mathbb{C})$의 근열]
$\mathfrak{t}$가 대각행렬 전체이고 $\alpha = \varepsilon_1 - \varepsilon_2$, $\beta = \varepsilon_2 - \varepsilon_3$이라 합시다. $h_\alpha = \operatorname{diag}(1, -1, 0)$이므로 $\beta(h_\alpha) = -1$입니다. $\beta + \alpha = \varepsilon_1 - \varepsilon_3$은 근이고 $\beta + 2\alpha$와 $\beta - \alpha$는 근이 아니므로 $p = 1$, $q = 0$이며 $q - p = -1$입니다. $e_\alpha = E_{1,2}$, $f_\alpha = E_{2,1}$로 두면 $[f_\alpha, [e_\alpha, E_{2,3}]] = [E_{2,1}, E_{1,3}] = E_{2,3}$이고 $p(q + 1) = 1$과 맞습니다.
:::

:::example[항이 세 개인 근열]
$4 \times 4$ 행렬 가운데 다음 열 개가 생성하는 부분공간 $L$을 봅시다.
$$
\begin{aligned}
&E_{1,1} - E_{3,3}, \quad E_{2,2} - E_{4,4}, \\
&E_{1,2} - E_{4,3}, \quad E_{2,1} - E_{3,4}, \\
&E_{1,3}, \quad E_{3,1}, \quad E_{2,4}, \quad E_{4,2}, \\
&E_{1,4} + E_{2,3}, \quad E_{4,1} + E_{3,2}
\end{aligned}
$$
괄호를 계산해 보면 $L$은 $\mathfrak{gl}_4(\mathbb{C})$의 부분 리 대수입니다. $L$이 반단순인 것은 다음과 같이 봅니다. $L$의 모든 원소에 대하여 불변인 부분공간 $U \ne \{0\}$이 있다고 합시다. $\operatorname{diag}(2, 1, -2, -1) \in L$의 고윳값이 서로 다르므로 $U$는 표준기저의 벡터 $e_i$를 하나 포함하고, 나머지 원소를 곱해 $e_1, e_2, e_3, e_4$를 모두 얻습니다. 그래서 $L$은 $\mathbb{C}^4$에 기약으로 작용하고, 대각합이 모두 $0$이므로 [[irreducible-linear-lie-algebra|기약으로 작용하는 리 대수의 근기]]의 (3)에 의해 반단순입니다.

앞의 두 원소가 생성하는 $\mathfrak{t}$는 자기 자신을 중심화하는 토랄 부분대수이므로 극대입니다. $h = \operatorname{diag}(a, b, -a, -b)$에서 $\alpha(h) = a - b$, $\beta(h) = 2b$로 두면 $E_{1,2} - E_{4,3} \in L_\alpha$, $E_{2,4} \in L_\beta$입니다. $\beta + \alpha$의 값은 $a + b$, $\beta + 2\alpha$의 값은 $2a$이고 둘 다 근이며, $\beta + 3\alpha$와 $\beta - \alpha$는 근이 아닙니다. 그래서 $p = 2$, $q = 0$입니다. $h_\alpha = \operatorname{diag}(1, -1, -1, 1)$에서 $\beta(h_\alpha) = -2 = q - p$입니다.

$e_\alpha = E_{1,2} - E_{4,3}$, $f_\alpha = E_{2,1} - E_{3,4}$로 두면 $[e_\alpha, E_{2,4}] = E_{1,4} + E_{2,3}$이고 $[f_\alpha, E_{1,4} + E_{2,3}] = 2E_{2,4}$입니다. $p(q + 1) = 2$와 맞습니다.
:::

:::example[근열의 항이 하나뿐인 경우]
$L$이 $\mathfrak{sl}_2(\mathbb{C})$ 두 개의 [[direct-sum-of-lie-algebras|직합]]이고 $\alpha$가 첫째 성분의 근, $\beta$가 둘째 성분의 근이면 $\beta + \alpha$와 $\beta - \alpha$는 근이 아닙니다. $p = q = 0$이고 $\beta(h_\alpha) = 0$이며, $L_\alpha$와 $L_\beta$의 원소는 교환합니다. (4)의 표현은 $1$차원인 $\mathcal{V}_0$입니다.
:::

:::counterexample[$\beta(h_\alpha) = 0$이어도 근열의 항이 하나가 아닐 수 있다]
위의 $4 \times 4$ 예에서 $\alpha(h) = a - b$이고 $\gamma(h) = a + b$라 합시다. $\gamma(h_\alpha) = 1 - 1 = 0$입니다. 그런데 $\gamma + \alpha$의 값은 $2a$, $\gamma - \alpha$의 값은 $2b$이고 둘 다 근입니다. $p = q = 1$이고 $q - p = 0$입니다. $\beta(h_\alpha) = 0$에서 얻는 것은 $p = q$뿐이고, $[L_\alpha, L_\gamma] = \{0\}$이라고 말할 수 없습니다.
:::

:::counterexample[$\beta = -\alpha$이면 끊어지지 않는다는 말이 맞지 않는다]
$\beta = -\alpha$로 두면 $\beta + k\alpha$가 근인 $k$는 $0$과 $2$이고, $k = 1$에서는 $0$이 되어 근이 아닙니다. 그 자리에는 근 공간 대신 $\mathfrak{t}$가 있습니다. 그래서 (1)에서는 $\beta \ne \alpha$, $\beta \ne -\alpha$라고 가정합니다.
:::

## 확인 질문

:::check[$\beta(h_\alpha) = -3$이면 $\beta + 2\alpha$는 근인가?]
그렇습니다. $\beta(h_\alpha)$는 $2$도 $-2$도 아니므로 $\beta \ne \alpha$, $\beta \ne -\alpha$입니다. $q - p = -3$이므로 $p = q + 3 \ge 3$이고, $0 \le k \le p$인 모든 $k$에서 $\beta + k\alpha$는 근입니다.
:::

:::check[$\alpha + \beta \in \Phi$일 때 $x \in L_\alpha$, $y \in L_\beta$가 $[x, y] = 0_L$이면 무엇을 알 수 있는가?]
$x = 0_L$이거나 $y = 0_L$입니다. (3)의 (i)이 말하는 것입니다. $\alpha + \beta$가 근이 아니면 이런 결론을 얻을 수 없습니다.
:::
