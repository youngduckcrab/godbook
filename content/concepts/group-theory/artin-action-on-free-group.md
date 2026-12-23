---
title: 자유군 위의 땋임군의 작용
title_en: The Action of the Braid Group on a Free Group
aliases: [아르틴 작용, 아르틴 표현, 땋임이 정하는 자기동형사상, 땋임으로 열 바꾸기, Artin action, Artin representation, action of the braid group on a free group, Hurwitz action]
kind: theorem
proof: full
field: group-theory
msc: ["20"]
level: undergrad
summary: 군의 원소 n개로 된 열의 이웃한 두 항을 켤레로 바꾸는 전단사가 땋임 관계를 만족함을 보이고, 땋임의 낱말을 왼쪽부터 차례로 적용해 열을 바꾸는 방법을 정한다. 거꾸로 곱한 원소와 생성하는 부분군이 보존된다는 것, 땋임군에서 자유군의 자기동형사상의 군으로 가는 준동형, 땋임이 정하는 표시와 그 군이 켤레에서 바뀌지 않는다는 것, 생성원을 차례로 곱한 땋임의 거듭제곱을 적용한 식을 증명한다.
requires: [function, inverse-function, function-composition, injective-surjective-bijective, prime-number, well-ordering-principle, mathematical-induction, congruence-modulo-n, division-theorem, group, group-basic-properties, power-in-a-group, laws-of-exponents, finite-product-in-a-group, subgroup, subgroup-generated-by-a-subset, group-homomorphism, group-isomorphism, symmetric-group, cycle-permutation, group-action, free-group, universal-property-of-free-groups, group-presentation, changing-a-presentation, braid-group]
sources:
  - ref: birman-brendle-braids-survey
    loc: "4.7절 Additional representations of Bn, 식 (20), p. 58; 5.7절 Other solutions to the word problem 의 넷째 방법, p. 76"
    checked: original
    note: "출처는 식 (20)에서 σ_i 가 x_i 를 x_{i+1} 로, x_{i+1} 을 x_{i+1}^{-1}x_i x_{i+1} 로 보내는 식을 적는다. 이 식은 x_1 x_2 ⋯ x_n 을 보존한다. 이 항목의 σ_i 는 x_i 를 x_i^{-1}x_{i+1}x_i 로, x_{i+1} 을 x_i 로 보내고 x_n ⋯ x_1 을 보존한다. 두 식은 관례가 다르다. 출처는 이 작용이 단사라고 적고(p.58, p.76) 증명은 다른 문헌에 맡긴다. 이 항목은 단사라는 것을 진술하지 않는다."
  - ref: boden-virtual-knot-groups
    loc: "3절 The reduced virtual knot group, 식 (3)–(5), pp. 11–12"
    checked: original
    note: "출처는 가상 땋임군이 생성원이 k + 2 개인 자유군에 자기동형으로 작용하게 한다. 식 (4)에서 v = 1 로 두면 σ_i 는 x̄_i 를 x̄_{i+1} 로, x̄_{i+1} 을 x̄_{i+1}^{-1}x̄_i x̄_{i+1} 로 보내므로 Birman–Brendle 의 식 (20)과 같다. 식 (5)의 관계 x̄_i = x̄_i^β 는 (7)의 P_β 의 관계와 같은 꼴이다. 출처의 표시에는 생성원 v, s 와 관계 [v, s] = 1 이 더 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
땋임군 $\mathfrak{B}_n$과 $\sigma_i$, $\operatorname{perm}$은 [[braid-group|땋임군]]의 것이다. 대칭군 $S_X$와 그 곱(합성)은 [[symmetric-group|대칭군]], $\langle X \rangle$는 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]], 네 개 이상의 원소의 곱과 빈 곱은 [[finite-product-in-a-group|군의 유한 곱]]의 것이다.

$G$가 군이고 $e$가 그 항등원이며 $n$이 자연수라 하자. $G$의 원소의 길이 $n$인 열 $g = (g_1, \dots, g_n)$, 곧 함수 $\{1, \dots, n\} \to G$ 전체의 집합을 $G^n$으로 쓴다. $1 \le i \le n - 1$일 때 $A_i : G^n \to G^n$을
$$
\begin{gathered}
A_i(g)_i = g_i^{-1} g_{i+1} g_i, \\
A_i(g)_{i+1} = g_i, \\
A_i(g)_j = g_j \quad (j \ne i,\ j \ne i + 1)
\end{gathered}
$$
로 정한다.

1. (땋임 관계) $A_i$는 전단사이고, 그 역함수는 $h$의 $i$번째 항을 $h_{i+1}$로, $i + 1$번째 항을 $h_{i+1} h_i h_{i+1}^{-1}$로 바꾸고 나머지를 그대로 둔다. $1 \le i \le n - 2$이면 $A_i \circ A_{i+1} \circ A_i = A_{i+1} \circ A_i \circ A_{i+1}$이고, $|i - j| \ge 2$이면 $A_i \circ A_j = A_j \circ A_i$이다.
2. (땋임으로 열 바꾸기) $g \in G^n$과 $\beta \in \mathfrak{B}_n$에 $G^n$의 원소 $g \cdot \beta$를 대응시키는 함수로서 모든 $g$, $\beta$, $\gamma$, $i$에서
   $$
   \begin{gathered}
   g \cdot e = g, \\
   g \cdot (\beta\gamma) = (g \cdot \beta) \cdot \gamma, \\
   g \cdot \sigma_i = A_i(g)
   \end{gathered}
   $$
   인 것이 정확히 하나 있다. $g \cdot \sigma_i^{-1} = A_i^{-1}(g)$이다. 곧 $\beta = \sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$이면 $g \cdot \beta$는 $g$에 $A_{i_1}^{\varepsilon_1}, \dots, A_{i_r}^{\varepsilon_r}$을 **왼쪽 것부터 차례로** 한 것이다. $(\beta, g)$에 $g \cdot \beta^{-1}$을 대응시키는 함수는 $\mathfrak{B}_n$의 $G^n$ 위의 [[group-action|작용]]이다.
3. (준동형) $f : G \to H$가 군 준동형이고 $f(g) = (f(g_1), \dots, f(g_n))$으로 쓰면 $f(g \cdot \beta) = f(g) \cdot \beta$이다.
4. (보존되는 것) $h = g \cdot \beta$이면
   $$
   h_n h_{n-1} \cdots h_1 = g_n g_{n-1} \cdots g_1
   $$
   이고 $\langle \{h_1, \dots, h_n\} \rangle = \langle \{g_1, \dots, g_n\} \rangle$이다.
5. (치환과 켤레) $\pi = \operatorname{perm}(\beta)$이고 $h = g \cdot \beta$라 하자. 모든 $i$에서 $h_i = w g_{\pi(i)} w^{-1}$인 $w \in \langle \{g_1, \dots, g_n\} \rangle$가 있다. 특히 $G$가 아벨군이면 $h_i = g_{\pi(i)}$이다.
6. (자유군의 자기동형사상) $F_n$을 서로 다른 $n$개의 원소 $x_1, \dots, x_n$ 위의 [[free-group|자유군]]이라 하고 $x = (x_1, \dots, x_n) \in F_n^{\,n}$이라 하자. $\beta \in \mathfrak{B}_n$에 대하여 모든 $i$에서 $\theta_\beta(x_i) = (x \cdot \beta)_i$인 준동형을 $\theta_\beta : F_n \to F_n$이라 하자.
   - (i) $\theta_{\sigma_i}$는 $x_i$를 $x_i^{-1} x_{i+1} x_i$로, $x_{i+1}$을 $x_i$로 보내고 나머지 $x_j$를 고정한다.
   - (ii) $\theta_{\beta\gamma} = \theta_\beta \circ \theta_\gamma$이다. 모든 $\theta_\beta$는 동형사상이고, $F_n$에서 $F_n$으로의 동형사상 전체는 합성으로 군을 이루고, $\beta$에 $\theta_\beta$를 대응시키는 함수는 $\mathfrak{B}_n$에서 이 군으로의 준동형이다.
   - (iii) $\theta_\beta(x_n x_{n-1} \cdots x_1) = x_n x_{n-1} \cdots x_1$이다.
   - (iv) $g \in G^n$이고 $\varphi : F_n \to G$가 모든 $i$에서 $\varphi(x_i) = g_i$인 준동형이면 $(g \cdot \beta)_i = \varphi(\theta_\beta(x_i))$이다.
7. (땋임이 정하는 표시) $\beta \in \mathfrak{B}_n$에 대하여 표시
   $$
   \begin{aligned}
   P_\beta = \langle x_1, \dots, x_n \mid{} &x_i = \theta_\beta(x_i) \\
   &(1 \le i \le n) \rangle
   \end{aligned}
   $$
   를 생각하자.
   - (i) $f$에 열 $(f(\overline{x_1}), \dots, f(\overline{x_n}))$을 대응시키는 것은 준동형 $P_\beta \to G$ 전체의 집합에서 $\{g \in G^n : g \cdot \beta = g\}$로의 전단사이다.
   - (ii) $n$개의 관계 가운데 어느 하나를 빼도 같은 군이다.
   - (iii) $P_{\beta^{-1}} = P_\beta$이고, 모든 $\gamma \in \mathfrak{B}_n$에서 $P_{\gamma\beta\gamma^{-1}} \cong P_\beta$이다.
   - (iv) 모든 $i$에서 $\overline{x_i}$와 $\overline{x_{\pi(i)}}$는 $P_\beta$에서 켤레이다. 여기서 $\pi = \operatorname{perm}(\beta)$이다.
8. (생성원을 차례로 곱한 땋임) $\delta = \sigma_1 \sigma_2 \cdots \sigma_{n-1}$이라 하자($n = 1$이면 $\delta = e$). $g \in G^n$에 대하여, 정수 $k$마다 $y_k \in G$를 $k \equiv i \pmod n$([[congruence-modulo-n|합동 (mod n)]])인 $i \in \{1, \dots, n\}$에 대한 $g_i$로 정하고, $0$ 이상인 정수 $j$마다 $d_j = y_j y_{j-1} \cdots y_1$($d_0 = e$)이라 하자.
   - (i) $j \ge 0$이고 $1 \le i \le n$이면 $(g \cdot \delta^j)_i = d_j^{-1}\, y_{i+j}\, d_j$이다.
   - (ii) $d = g_n g_{n-1} \cdots g_1$이라 하면 모든 $i$에서 $(g \cdot \delta^n)_i = d^{-1} g_i d$이다.
   - (iii) $q$가 자연수일 때, $g \cdot \delta^q = g$인 것은 정확히 모든 정수 $k$에서 $y_{k+q} = d_q\, y_k\, d_q^{-1}$일 때이다.
:::

:::english
The braid group $\mathfrak{B}_n$, $\sigma_i$ and $\operatorname{perm}$ are as in the entry on the braid group. The symmetric group $S_X$ and its product (composition), the subgroup $\langle X \rangle$ generated by a subset, products of four or more elements and the empty product are as in the corresponding entries.

Let $G$ be a group with identity $e$, and let $n$ be a natural number. Write $G^n$ for the set of all sequences $g = (g_1, \dots, g_n)$ of length $n$ of elements of $G$, that is, of all functions $\{1, \dots, n\} \to G$. For $1 \le i \le n - 1$ define $A_i : G^n \to G^n$ by
$$
\begin{gathered}
A_i(g)_i = g_i^{-1} g_{i+1} g_i, \\
A_i(g)_{i+1} = g_i, \\
A_i(g)_j = g_j \quad (j \ne i,\ j \ne i + 1).
\end{gathered}
$$

1. (Braid relations) $A_i$ is a bijection, and its inverse changes the $i$th term of $h$ to $h_{i+1}$ and the $(i+1)$th term to $h_{i+1} h_i h_{i+1}^{-1}$ and leaves the others unchanged. If $1 \le i \le n - 2$, then $A_i \circ A_{i+1} \circ A_i = A_{i+1} \circ A_i \circ A_{i+1}$; if $|i - j| \ge 2$, then $A_i \circ A_j = A_j \circ A_i$.
2. (Changing sequences by braids) There is exactly one function assigning to $g \in G^n$ and $\beta \in \mathfrak{B}_n$ an element $g \cdot \beta$ of $G^n$ such that
   $$
   \begin{gathered}
   g \cdot e = g, \\
   g \cdot (\beta\gamma) = (g \cdot \beta) \cdot \gamma, \\
   g \cdot \sigma_i = A_i(g)
   \end{gathered}
   $$
   for all $g$, $\beta$, $\gamma$, $i$. We have $g \cdot \sigma_i^{-1} = A_i^{-1}(g)$. That is, if $\beta = \sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$, then $g \cdot \beta$ is obtained from $g$ by applying $A_{i_1}^{\varepsilon_1}, \dots, A_{i_r}^{\varepsilon_r}$ in order, **starting from the left**. The function assigning $g \cdot \beta^{-1}$ to $(\beta, g)$ is an action of $\mathfrak{B}_n$ on $G^n$.
3. (Homomorphisms) If $f : G \to H$ is a group homomorphism and we write $f(g) = (f(g_1), \dots, f(g_n))$, then $f(g \cdot \beta) = f(g) \cdot \beta$.
4. (What is preserved) If $h = g \cdot \beta$, then
   $$
   h_n h_{n-1} \cdots h_1 = g_n g_{n-1} \cdots g_1
   $$
   and $\langle \{h_1, \dots, h_n\} \rangle = \langle \{g_1, \dots, g_n\} \rangle$.
5. (Permutation and conjugates) Let $\pi = \operatorname{perm}(\beta)$ and $h = g \cdot \beta$. For every $i$ there is $w \in \langle \{g_1, \dots, g_n\} \rangle$ with $h_i = w g_{\pi(i)} w^{-1}$. In particular, if $G$ is abelian, then $h_i = g_{\pi(i)}$.
6. (Automorphisms of a free group) Let $F_n$ be the free group on $n$ distinct elements $x_1, \dots, x_n$, and let $x = (x_1, \dots, x_n) \in F_n^{\,n}$. For $\beta \in \mathfrak{B}_n$ let $\theta_\beta : F_n \to F_n$ be the homomorphism with $\theta_\beta(x_i) = (x \cdot \beta)_i$ for every $i$.
   - (i) $\theta_{\sigma_i}$ sends $x_i$ to $x_i^{-1} x_{i+1} x_i$ and $x_{i+1}$ to $x_i$, and fixes the other $x_j$.
   - (ii) $\theta_{\beta\gamma} = \theta_\beta \circ \theta_\gamma$. Every $\theta_\beta$ is an isomorphism, and assigning $\theta_\beta$ to $\beta$ is a homomorphism from $\mathfrak{B}_n$ to the group formed under composition by all isomorphisms from $F_n$ to $F_n$.
   - (iii) $\theta_\beta(x_n x_{n-1} \cdots x_1) = x_n x_{n-1} \cdots x_1$.
   - (iv) If $g \in G^n$ and $\varphi : F_n \to G$ is the homomorphism with $\varphi(x_i) = g_i$ for every $i$, then $(g \cdot \beta)_i = \varphi(\theta_\beta(x_i))$.
7. (The presentation defined by a braid) For $\beta \in \mathfrak{B}_n$ consider the presentation
   $$
   \begin{aligned}
   P_\beta = \langle x_1, \dots, x_n \mid{} &x_i = \theta_\beta(x_i) \\
   &(1 \le i \le n) \rangle.
   \end{aligned}
   $$
   - (i) Assigning to $f$ the sequence $(f(\overline{x_1}), \dots, f(\overline{x_n}))$ is a bijection from the set of all homomorphisms $P_\beta \to G$ to $\{g \in G^n : g \cdot \beta = g\}$.
   - (ii) Omitting any one of the $n$ relations gives the same group.
   - (iii) $P_{\beta^{-1}} = P_\beta$, and $P_{\gamma\beta\gamma^{-1}} \cong P_\beta$ for every $\gamma \in \mathfrak{B}_n$.
   - (iv) For every $i$, $\overline{x_i}$ and $\overline{x_{\pi(i)}}$ are conjugate in $P_\beta$, where $\pi = \operatorname{perm}(\beta)$.
8. (The product of the generators in order) Let $\delta = \sigma_1 \sigma_2 \cdots \sigma_{n-1}$ ($\delta = e$ if $n = 1$). For $g \in G^n$ and each integer $k$ let $y_k \in G$ be $g_i$ for the $i \in \{1, \dots, n\}$ with $k \equiv i \pmod n$, and for each integer $j \ge 0$ let $d_j = y_j y_{j-1} \cdots y_1$ ($d_0 = e$).
   - (i) If $j \ge 0$ and $1 \le i \le n$, then $(g \cdot \delta^j)_i = d_j^{-1}\, y_{i+j}\, d_j$.
   - (ii) If $d = g_n g_{n-1} \cdots g_1$, then $(g \cdot \delta^n)_i = d^{-1} g_i d$ for every $i$.
   - (iii) For a natural number $q$, we have $g \cdot \delta^q = g$ exactly when $y_{k+q} = d_q\, y_k\, d_q^{-1}$ for every integer $k$.
:::

## 직관

줄지어 선 $n$개의 자리에 군의 원소가 하나씩 적혀 있습니다. $\sigma_i$는 이웃한 두 자리의 원소를 맞바꾸는데, 한쪽은 그대로 옮기고 다른 쪽은 지나가면서 켤레로 바꿉니다. $g_i$가 오른쪽으로 옮겨 가는 동안 $g_{i+1}$은 왼쪽으로 오면서 $g_i^{-1} g_{i+1} g_i$가 됩니다.

켤레로 바꾸는 방식은 곱을 지키도록 정해져 있습니다. 바꾸기 전의 $g_{i+1}g_i$와 바꾼 뒤의 $g_i \cdot g_i^{-1}g_{i+1}g_i$가 같기 때문에, 번호가 큰 것부터 곱한 $g_n \cdots g_1$은 바뀌지 않습니다. 번호가 작은 것부터 곱한 $g_1 \cdots g_n$은 일반적으로 바뀝니다. 켤레를 반대쪽으로 잡는 문헌에서는 두 말이 서로 바뀝니다.

차례를 조심해야 합니다. $g \cdot (\beta\gamma) = (g \cdot \beta) \cdot \gamma$이므로 낱말 $\sigma_1\sigma_2$는 $A_1$을 먼저, $A_2$를 나중에 합니다. 함수의 합성으로 적으면 $A_2 \circ A_1$입니다. 그런데 자유군의 준동형으로 바꾸어 적으면 차례가 다시 뒤집혀 $\theta_{\sigma_1\sigma_2} = \theta_{\sigma_1} \circ \theta_{\sigma_2}$가 됩니다. $x \cdot \beta$를 구한 뒤 $\gamma$를 하는 것은 $x \cdot \gamma$라는 식에 $x_i$ 대신 $(x \cdot \beta)_i$를 넣는 것이기 때문입니다.

(7)의 표시는 "$\beta$를 해도 그대로인 열"을 가장 일반적으로 갖는 군입니다. 땋임의 위 끝과 아래 끝을 같은 자리끼리 이으면 두 끝에 적힌 원소가 같아야 하고, 그 조건이 관계 $x_i = \theta_\beta(x_i)$입니다.

## 증명

:::idea
(1)은 세 자리에서 직접 계산한다. (2)는 $\sigma_i$를 $A_i^{-1}$로 보내는 준동형에서 얻는다. 나머지는 $A_i$ 하나에 대해 확인하고 낱말의 길이에 대한 귀납법으로 넓힌다. (6)과 (7)은 (3)을 자유군에서 나가는 준동형에 쓴 것이다.
:::

:::hint
세 항 $(a, b, c)$에 $A_1$, $A_2$, $A_1$을 차례로 해 보고, $A_2$, $A_1$, $A_2$를 차례로 한 것과 견주어 봅니다.
:::

:::hint
(8)의 (i)은 $j = 1$일 때를 먼저 확인합니다. $g_1$이 오른쪽 끝까지 옮겨 가는 동안 나머지가 모두 $g_1$로 켤레가 됩니다. $g \cdot \delta^j$를 새 열로 보고 같은 식을 한 번 더 쓰면 어떻게 될까요?
:::

:::proof
"낱말의 길이에 대한 귀납법"은 $\beta = \sigma_{i_1}^{\varepsilon_1} \cdots \sigma_{i_r}^{\varepsilon_r}$의 $r$에 대한 것이다.

**(1)** 진술의 함수를 $A'_i$라 하자. $h = A_i(g)$이면 $h_{i+1} = g_i$이고 $h_{i+1}h_ih_{i+1}^{-1} = g_i(g_i^{-1}g_{i+1}g_i)g_i^{-1} = g_{i+1}$이므로 $A'_i(A_i(g)) = g$이다. $g = A'_i(h)$이면 $g_i^{-1}g_{i+1}g_i = h_{i+1}^{-1}(h_{i+1}h_ih_{i+1}^{-1})h_{i+1} = h_i$이고 $g_i = h_{i+1}$이므로 $A_i(A'_i(h)) = h$이다.

$|i - j| \ge 2$이면 $A_i$와 $A_j$는 겹치지 않는 자리의 항만 읽고 바꾸므로 교환된다. $i$, $i + 1$, $i + 2$번째 항이 $a$, $b$, $c$인 열에 $A_i$, $A_{i+1}$, $A_i$를 차례로 하면 세 항은
$$
\begin{aligned}
&(a^{-1}ba,\ a,\ c), \\
&(a^{-1}ba,\ a^{-1}ca,\ a), \\
&(a^{-1}b^{-1}cba,\ a^{-1}ba,\ a)
\end{aligned}
$$
이 된다. 마지막 줄의 첫 항은 $(a^{-1}ba)^{-1}(a^{-1}ca)(a^{-1}ba)$를 계산한 것이다. $A_{i+1}$, $A_i$, $A_{i+1}$을 차례로 하면
$$
\begin{aligned}
&(a,\ b^{-1}cb,\ b), \\
&(a^{-1}b^{-1}cba,\ a,\ b), \\
&(a^{-1}b^{-1}cba,\ a^{-1}ba,\ a)
\end{aligned}
$$
이다. 마지막 줄이 같고 나머지 항은 그대로이다.

**(2)** 대칭군 $S_{G^n}$에서 $A_i^{-1}$들은 (1)의 등식의 양변의 역원을 잡아 얻는 등식을 만족한다. 땋임 관계의 양변은 거꾸로 적어도 같은 꼴이므로 [[braid-group|땋임군]]의 (1)에 의해 $\rho(\sigma_i) = A_i^{-1}$인 준동형 $\rho : \mathfrak{B}_n \to S_{G^n}$이 하나 있다. $g \cdot \beta = \rho(\beta^{-1})(g)$로 정하면 $g \cdot \sigma_i = A_i(g)$이고
$$
\begin{aligned}
g \cdot (\beta\gamma) &= \rho(\gamma^{-1}\beta^{-1})(g) \\
&= \rho(\gamma^{-1})(\rho(\beta^{-1})(g)) \\
&= (g \cdot \beta) \cdot \gamma
\end{aligned}
$$
이다. $g \cdot e = g$이고, $(g \cdot \sigma_i^{-1}) \cdot \sigma_i = g \cdot e = g$이므로 $g \cdot \sigma_i^{-1} = A_i^{-1}(g)$이다. 세 조건을 만족하는 함수에서는 이 식까지가 조건에서 나오므로, 둘째 조건에 의해 모든 낱말에서 값이 정해지고 함수는 하나뿐이다. $g \cdot \beta^{-1} = \rho(\beta)(g)$이므로 마지막 문장은 [[group-action|군의 작용]]의 (3)이다.

**(3)** 준동형은 곱과 역원을 지키므로 $\beta = \sigma_i$와 $\beta = \sigma_i^{-1}$에서 성립한다. 낱말의 길이에 대한 귀납법을 쓴다.

**(4)** $h = A_i(g)$이면 $h_{i+1}h_i = g_i(g_i^{-1}g_{i+1}g_i) = g_{i+1}g_i$이고 다른 항은 같으므로 곱이 같다. 또 $h$의 항은 모두 $g$의 항이 생성하는 부분군에 속하고, (1)의 역함수의 식에 의해 거꾸로도 그러므로 두 부분군이 같다. $h = A_i^{-1}(g)$이면 $g = A_i(h)$이므로 같은 결론이다. 귀납법으로 모든 $\beta$에서 성립한다.

**(5)** $\beta = e$이면 $w = e$이다. $\beta$에서 성립한다고 하고 $h = g \cdot \beta$, $\varepsilon \in \{1, -1\}$, $h' = h \cdot \sigma_j^{\varepsilon}$이라 하자. $s = (j\ \ j{+}1)$이라 하면 $A_j$와 $A_j^{-1}$의 식에서 $h'_i$는 $h_{s(i)}$이거나, $h$의 항이나 그 역원에 의한 $h_{s(i)}$의 켤레이다. $h_{s(i)}$는 $g_{\pi(s(i))}$의 켤레이고 $\operatorname{perm}(\beta\sigma_j^{\varepsilon}) = \pi \circ s$이다. 켤레를 만드는 원소는 (4)에 의해 모두 $\langle \{g_1, \dots, g_n\} \rangle$에 속한다. 아벨군에서는 켤레가 자기 자신이다.

**(6)** 이런 준동형은 [[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)에 의해 하나씩 있다. (i)은 $A_i$의 정의이다. (iv)는 $\varphi(x) = g$에 (3)을 쓴 것이다. 곧 $g \cdot \beta = \varphi(x) \cdot \beta = \varphi(x \cdot \beta)$이고 $x \cdot \beta = \theta_\beta(x)$이다.

(ii) (3)을 $f = \theta_\beta$에 쓰면
$$
\begin{aligned}
x \cdot (\beta\gamma) &= (x \cdot \beta) \cdot \gamma = \theta_\beta(x) \cdot \gamma \\
&= \theta_\beta(x \cdot \gamma) = \theta_\beta(\theta_\gamma(x))
\end{aligned}
$$
이므로 $\theta_{\beta\gamma}$와 $\theta_\beta \circ \theta_\gamma$는 $x_1, \dots, x_n$에서 같고, 보편 성질의 유일성에 의해 같은 준동형이다. $\theta_e$는 항등함수이므로 $\theta_{\beta^{-1}}$은 $\theta_\beta$의 역함수이고 $\theta_\beta$는 동형사상이다. [[group-isomorphism|군의 동형]]의 (1), (2)에 의해 $F_n$에서 $F_n$으로의 동형사상 전체는 $S_{F_n}$의 부분군이므로 합성으로 군을 이룬다. (iii)은 (4)를 $g = x$에 쓴 것이다.

**(7)** "표시의 ($n$)"은 [[group-presentation|생성원과 관계로 정한 군]]의 번호이다.

(i) 표시의 (4)에 의해 준동형 $P_\beta \to G$는 관계를 지키는 함수, 곧 $x_i$에서의 값이 $g_i$인 함수로서 관계를 지키는 것과 하나씩 대응한다. (6)의 (iv)의 $\varphi$로 적으면 관계를 지킨다는 조건은 모든 $i$에서 $g_i = \varphi(\theta_\beta(x_i)) = (g \cdot \beta)_i$이다.

(ii) $j$번째 관계를 뺀 표시의 군을 $P'$이라 하고 $P'$에서의 류를 생각하자. $i \ne j$이면 $\overline{x_i} = \overline{\theta_\beta(x_i)}$이다. (6)의 (iii)에 의해 $\overline{\theta_\beta(x_n)} \cdots \overline{\theta_\beta(x_1)} = \overline{x_n} \cdots \overline{x_1}$이고, $j$번째를 뺀 인수는 양쪽이 같으므로 왼쪽과 오른쪽에서 지우면 $\overline{\theta_\beta(x_j)} = \overline{x_j}$이다. 따라서 뺀 관계는 나머지의 따름 관계이고, [[changing-a-presentation|표시를 바꾸는 방법]]의 (1)의 (i)에 의해 $P' = P_\beta$이다.

(iii) $P_\beta$에서 $\overline{x} = (\overline{x_1}, \dots, \overline{x_n})$이라 하면 (i)을 항등함수에 써서 $\overline{x} \cdot \beta = \overline{x}$이다. 양변에 $\beta^{-1}$을 하면 $\overline{x} \cdot \beta^{-1} = \overline{x}$이므로 $P_{\beta^{-1}}$의 관계의 류는 $P_\beta$에서 항등원이다. $\beta$와 $\beta^{-1}$의 구실을 바꾸어도 같으므로, 표시를 바꾸는 방법의 (1)에 의해 두 군은 같다.

$\beta' = \gamma\beta\gamma^{-1}$이라 하고 $P_{\beta'}$에서의 류의 열을 $\overline{x}'$으로 쓰자. $P_\beta$의 열 $u = \overline{x} \cdot \gamma^{-1}$은
$$
\begin{aligned}
u \cdot \beta' &= \overline{x} \cdot (\gamma^{-1}\gamma\beta\gamma^{-1}) \\
&= (\overline{x} \cdot \beta) \cdot \gamma^{-1} = u
\end{aligned}
$$
를 만족하므로, (i)에 의해 $f(\overline{x}') = \overline{x} \cdot \gamma^{-1}$인 준동형 $f : P_{\beta'} \to P_\beta$가 있다. $\beta = \gamma^{-1}\beta'\gamma$이므로 같은 방법으로 $h(\overline{x}) = \overline{x}' \cdot \gamma$인 준동형 $h : P_\beta \to P_{\beta'}$이 있다. (3)에 의해
$$
\begin{aligned}
f(h(\overline{x})) &= f(\overline{x}') \cdot \gamma \\
&= (\overline{x} \cdot \gamma^{-1}) \cdot \gamma = \overline{x}
\end{aligned}
$$
이고 마찬가지로 $h(f(\overline{x}')) = \overline{x}'$이다. 생성원을 고정하는 준동형은 항등함수이므로 $f$와 $h$는 서로 역함수이다.

(iv) $\overline{x} \cdot \beta = \overline{x}$에 (5)를 쓴다.

**(8)** $k$에 $y_k$를 대응시키는 것은 주기가 $n$이다. 곧 $y_{k+n} = y_k$이고 $1 \le i \le n$이면 $y_i = g_i$이다.

*$j = 1$.* $0 \le r \le n - 1$일 때 $g \cdot (\sigma_1 \cdots \sigma_r)$의 항은 차례로
$$
\begin{aligned}
&g_1^{-1}g_2g_1,\ \dots,\ g_1^{-1}g_{r+1}g_1, \\
&g_1,\ g_{r+2},\ \dots,\ g_n
\end{aligned}
$$
임을 $r$에 대한 귀납법으로 보인다. $r = 0$이면 $g$이다. $r$에서 성립하고 $r + 1 \le n - 1$이면, $r + 1$번째 항이 $g_1$이고 그다음 항이 $g_{r+2}$이므로 $A_{r+1}$은 이 둘을 $g_1^{-1}g_{r+2}g_1$과 $g_1$로 바꾼다. $r = n - 1$로 두면 $1 \le i \le n - 1$에서 $(g \cdot \delta)_i = g_1^{-1}g_{i+1}g_1 = y_1^{-1}y_{i+1}y_1$이고, $(g \cdot \delta)_n = g_1 = y_1^{-1}y_{n+1}y_1$이다.

*귀납.* $j = 0$이면 분명하다. $j$에서 성립한다고 하고 $h = g \cdot \delta^j$라 하자. $k$에 $d_j^{-1}y_{k+j}d_j$를 대응시키는 것은 주기가 $n$이고 $1 \le k \le n$에서 $h_k$이므로, $h$에서 만든 주기 $n$의 원소들이 이것이다. $j = 1$인 경우를 $h$에 쓰면
$$
\begin{aligned}
&(g \cdot \delta^{j+1})_i \\
&= (d_j^{-1}y_{1+j}d_j)^{-1}(d_j^{-1}y_{i+1+j}d_j) \\
&\qquad \cdot (d_j^{-1}y_{1+j}d_j) \\
&= d_j^{-1}y_{j+1}^{-1}\,y_{i+j+1}\,y_{j+1}d_j
\end{aligned}
$$
이고 $y_{j+1}d_j = d_{j+1}$이다. 이로써 (i)이 나온다. (ii)는 $d_n = d$이고 $y_{i+n} = g_i$이기 때문이다. (iii) (i)에 의해 $g \cdot \delta^q = g$인 것은 정확히 $1 \le k \le n$인 모든 $k$에서 $y_{k+q} = d_qy_kd_q^{-1}$일 때이다. 양변은 $k$를 $k + n$으로 바꾸어도 같으므로 모든 정수 $k$에서 성립하는 것과 같다.
:::

## 예시와 반례

:::example[$S_3$의 호환 두 개로 된 열]
$G = S_3$, $n = 2$이고 $g = ((1\ 2), (2\ 3))$이라 합시다. $g \cdot \sigma_1$의 첫 항은 $(1\ 2)(2\ 3)(1\ 2) = (1\ 3)$이고 둘째 항은 $(1\ 2)$입니다. 한 번 더 하면 첫 항이 $(1\ 3)(1\ 2)(1\ 3) = (2\ 3)$, 둘째 항이 $(1\ 3)$이고, 다시 하면 첫 항이 $(2\ 3)(1\ 3)(2\ 3) = (1\ 2)$, 둘째 항이 $(2\ 3)$입니다. 곧 $g \cdot \sigma_1^3 = g$이고, (7)의 (i)에 의해 $\overline{x_1}$, $\overline{x_2}$를 $(1\ 2)$, $(2\ 3)$으로 보내는 준동형 $P_{\sigma_1^3} \to S_3$이 있습니다. 세 열에서 둘째 항과 첫 항의 곱은 모두 $(1\ 3\ 2)$입니다.
:::

:::example[$n = 2$일 때의 $P_{\sigma_1^3}$]
$n = 2$이면 $\delta = \sigma_1$입니다. (8)의 (i)을 $j = 3$에 쓰면 $d_3 = x_1x_2x_1$이고 $(x \cdot \sigma_1^3)_1 = d_3^{-1}x_2d_3$입니다. 따라서 첫째 관계는 $x_1 = (x_1x_2x_1)^{-1}x_2(x_1x_2x_1)$, 곧 $x_1x_2x_1x_1 = x_2x_1x_2x_1$이고, 오른쪽의 $x_1$을 지우면 $x_1x_2x_1 = x_2x_1x_2$입니다. (7)의 (ii)에 의해 둘째 관계는 적지 않아도 되므로 $P_{\sigma_1^3} = \langle x_1, x_2 \mid x_1x_2x_1 = x_2x_1x_2 \rangle$입니다.
:::

:::counterexample[작은 번호부터 곱하면 달라지는 열]
(4)에서 곱의 순서를 바꾸면 성립하지 않는 열이 있습니다. $S_3$에서 $g = ((1\ 2\ 3), (1\ 2))$이고 $h = g \cdot \sigma_1$이라 합시다. $h_1 = (1\ 3\ 2)(1\ 2)(1\ 2\ 3) = (1\ 3)$이고 $h_2 = (1\ 2\ 3)$입니다. 작은 번호부터 곱하면 $g_1g_2 = (1\ 3)$이고 $h_1h_2 = (1\ 2)$로 다릅니다. 큰 번호부터 곱하면 $g_2g_1 = (2\ 3)$이고 $h_2h_1 = (2\ 3)$으로 같습니다.
:::

:::counterexample[치환이 항등치환이어도 열이 바뀌는 경우]
$\operatorname{perm}(\sigma_1^2)$은 항등치환입니다. 그러나 첫 예시의 $g = ((1\ 2), (2\ 3))$에서 $g \cdot \sigma_1^2 = ((2\ 3), (1\ 3))$이고 이것은 $g$와 다릅니다. (5)는 각 항이 켤레라는 것만 말하고, 같다는 것은 $G$가 아벨군일 때의 말입니다.
:::

## 확인 질문

:::check[$P_e$는 어떤 군인가? 또 $n = 2$일 때 $P_{\sigma_1}$은 어떤 군인가?]
$\theta_e$는 항등함수이므로 $P_e$의 관계는 모두 자유군의 항등원이고 $P_e$는 랭크가 $n$인 자유군 $F_n$과 동형입니다. $n = 2$이면 $P_{\sigma_1}$의 둘째 관계는 $x_2 = x_1$이고, (7)의 (ii)에 의해 이것 하나로 충분합니다. 따라서 $P_{\sigma_1} \cong \mathbb{Z}$입니다.
:::

:::check[$G$의 모든 원소가 $g_n \cdots g_1$과 교환되면 $g \cdot \delta^n$은 무엇인가?]
(8)의 (ii)에서 $d = g_n \cdots g_1$이 중심에 속하므로 모든 $i$에서 $d^{-1}g_id = g_i$이고 $g \cdot \delta^n = g$입니다. 일반적으로는 $\delta^n$이 열 전체를 $d$로 한꺼번에 켤레를 냅니다.
:::
