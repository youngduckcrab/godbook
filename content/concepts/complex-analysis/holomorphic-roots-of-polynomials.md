---
title: 계수가 정칙인 다항식의 정칙인 근
title_en: Holomorphic Roots of Polynomials with Holomorphic Coefficients
aliases: [단순근의 정칙 연장, 정칙함수의 음함수 정리 (다항식), 대수함수의 국소 분지, 유한 확대를 원판 위의 함수로, holomorphic root, holomorphic branch of an algebraic function]
kind: theorem
field: complex-analysis
msc: ["30C15", "32B10", "12H05"]
level: undergrad
summary: 계수가 정칙함수인 모닉 다항식의 단순근은 계수를 조금 움직이면 정칙함수로 따라 움직인다. 그래서 유리형 함수의 체의 유한 확대는 작은 원판 위의 유리형 함수의 체 안에 넣을 수 있다.
requires: [field-of-meromorphic-functions, rouche-theorem, number-of-zeros-in-a-disk, zeros-of-holomorphic-functions, identity-theorem, compact-subsets-of-complex-plane, continuity-of-complex-operations, complex-derivative, complex-derivative-rules, complex-plane-as-metric-space, zero-derivative-on-a-region, complex-triangle-inequality, modulus-of-complex-number, complex-field, fundamental-theorem-of-algebra, polynomial-ring, factor-theorem-for-polynomials, formal-derivative, evaluation-homomorphism, algebraic-element-and-minimal-polynomial, finite-extension-is-algebraic, simple-algebraic-extension, isomorphism-extension-to-simple-extension, extension-field, characteristic-of-a-ring, derivation-of-a-ring, derivation-on-a-finite-extension, differential-homomorphism, holomorphic-logarithm-and-roots]
proof: full
sources:
  - ref: khovanskii-comments-on-ritt
    loc: "2.2.3절 Functional differential fields and their extensions, p.5"
    checked: original
    note: "출처는 리만 곡면을 덮는 리만 곡면으로 옮겨 가면 함수의 체에 대수방정식의 근을 붙일 수 있다고 설명한다. 이 항목의 (3)은 덮는 곡면 대신 작은 원판으로 옮기고, 근이 정칙이라는 것을 (1)에서 루셰 정리로 증명한다."
  - ref: lebl-guide-complex-analysis
    loc: "2.2절 Exercise 2.2.20, p.37; 5.4절 Exercise 5.4.6, p.138"
    checked: original
    note: "Exercise 5.4.6 의 b)는 계수가 실변수의 연속함수인 다항식의 단순근을 연속으로 따라갈 수 있음을 보이라는 문제이다. (1)은 계수가 복소변수의 정칙함수인 경우이고 근이 정칙임과 도함수의 식까지 얻는다. 반례에 쓰는, 0 을 뺀 평면에 연속인 제곱근이 없다는 것은 Exercise 2.2.20 의 b)이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 계산과 인용 번호를 다시 대조하고, 앞 단원에 있는 아크탄젠트의 정의가 겹치지 않게 고쳤다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
정칙함수와 복소 미분은 [[complex-derivative|복소 미분]], 열린 공 $B(a, r)$와 닫힌 공 $C(a, r)$는 [[complex-plane-as-metric-space|복소평면의 거리]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]]의 것이다. 다항식환과 근은 [[polynomial-ring|다항식환]]과 [[evaluation-homomorphism|대입 준동형]], $f'$($f$가 다항식일 때)은 [[formal-derivative|형식적 도함수]], 유한 확대는 [[extension-field|확대체]]의 것이다. $\operatorname{Mer}(G)$와 제한 $f|_B$는 [[field-of-meromorphic-functions|유리형 함수의 체]]의 것이고, 미분 확대체와 미분 준동형은 [[derivation-of-a-ring|환의 미분]]과 [[differential-homomorphism|미분체의 준동형]]의 것이다.

(1)과 (2)에서 $G$는 $\mathbb{C}$의 열린집합이고 $n$은 자연수이며 $a_1, \dots, a_n : G \to \mathbb{C}$는 정칙함수이다. $z \in G$에서
$$
\begin{aligned}
P_z &= X^n + a_1(z)X^{n-1} \\
&\quad + \cdots + a_n(z) \in \mathbb{C}[X]
\end{aligned}
$$
로 두고, $P_z'$은 그 형식적 도함수이다.

1. (**단순근을 따라가기**) $z_0 \in G$, $w_0 \in \mathbb{C}$이고 $P_{z_0}(w_0) = 0$, $P_{z_0}'(w_0) \ne 0$이라 하자. $\varepsilon_1 > 0$이면, $\varepsilon \le \varepsilon_1$인 $\varepsilon > 0$과 $r > 0$이 있어 다음이 모두 성립한다.
   - (i) $B(z_0, r) \subseteq G$이고, 모든 $z \in B(z_0, r)$에서 $P_z$의 근이 $B(w_0, \varepsilon)$에 정확히 하나 있다. 그 근을 $\varphi(z)$라 하면 $\varphi(z_0) = w_0$이고 $P_z'(\varphi(z)) \ne 0$이다.
   - (ii) $\varphi : B(z_0, r) \to \mathbb{C}$는 정칙함수이고, 모든 $z \in B(z_0, r)$에서
     $$
     \begin{aligned}
     &\varphi'(z)\,P_z'(\varphi(z)) \\
     &\quad = -\sum_{j=1}^{n} a_j'(z)\,\varphi(z)^{n-j}
     \end{aligned}
     $$
     이다.
2. (**연속인 단순근은 정칙이고 한 점의 값으로 정해진다**) $U$가 비어 있지 않은 영역이고 $U \subseteq G$라 하자. $\psi : U \to \mathbb{C}$가 연속이고 모든 $z \in U$에서 $P_z(\psi(z)) = 0$, $P_z'(\psi(z)) \ne 0$이면 $\psi$는 정칙함수이다. $\psi_1$도 이 가정을 만족하는 함수이고 어떤 $b \in U$에서 $\psi_1(b) = \psi(b)$이면 $\psi_1 = \psi$이다.
3. (**유한 확대를 원판 위의 함수로**) $G$가 비어 있지 않은 영역이고 $K$가 체이며 $\rho : K \to \operatorname{Mer}(G)$가 $1$을 $1$로 보내는 환 준동형이라 하자. $L$이 $K$의 유한 확대이고 $U \subseteq G$가 비어 있지 않은 열린집합이면, 열린 공 $B \subseteq U$와 $1$을 $1$로 보내는 환 준동형 $\sigma : L \to \operatorname{Mer}(B)$가 있어 모든 $a \in K$에서 $\sigma(a) = \rho(a)|_B$이다. $\sigma$는 단사이다. $K$가 미분체이고 $L$이 $K$의 미분 확대체이며 $\rho$가 미분 준동형이면 $\sigma$도 미분 준동형이다.
:::

:::english
Holomorphic functions, complex derivatives, the open ball $B(a, r)$, the closed ball $C(a, r)$ and regions have their usual meaning on this site. For a polynomial $f$, $f'$ is the formal derivative. Finite extensions are those of extension fields. $\operatorname{Mer}(G)$ and the restriction $f|_B$ are those of the field of meromorphic functions, and differential extension fields and differential homomorphisms are those of the items on differential fields.

In (1) and (2), $G$ is an open subset of $\mathbb{C}$, $n$ is a natural number and $a_1, \dots, a_n : G \to \mathbb{C}$ are holomorphic. For $z \in G$ put
$$
\begin{aligned}
P_z &= X^n + a_1(z)X^{n-1} \\
&\quad + \cdots + a_n(z) \in \mathbb{C}[X],
\end{aligned}
$$
and let $P_z'$ be its formal derivative.

1. (**Following a simple root**) Let $z_0 \in G$, $w_0 \in \mathbb{C}$, $P_{z_0}(w_0) = 0$ and $P_{z_0}'(w_0) \ne 0$. If $\varepsilon_1 > 0$, there are $\varepsilon > 0$ with $\varepsilon \le \varepsilon_1$ and $r > 0$ such that all of the following hold.
   - (i) $B(z_0, r) \subseteq G$, and for every $z \in B(z_0, r)$ the polynomial $P_z$ has exactly one root in $B(w_0, \varepsilon)$. If this root is denoted $\varphi(z)$, then $\varphi(z_0) = w_0$ and $P_z'(\varphi(z)) \ne 0$.
   - (ii) $\varphi : B(z_0, r) \to \mathbb{C}$ is holomorphic, and for every $z \in B(z_0, r)$
     $$
     \begin{aligned}
     &\varphi'(z)\,P_z'(\varphi(z)) \\
     &\quad = -\sum_{j=1}^{n} a_j'(z)\,\varphi(z)^{n-j}.
     \end{aligned}
     $$
2. (**A continuous simple root is holomorphic and is determined by its value at one point**) Let $U$ be a nonempty region with $U \subseteq G$. If $\psi : U \to \mathbb{C}$ is continuous and $P_z(\psi(z)) = 0$, $P_z'(\psi(z)) \ne 0$ for every $z \in U$, then $\psi$ is holomorphic. If $\psi_1$ is another function satisfying these assumptions and $\psi_1(b) = \psi(b)$ for some $b \in U$, then $\psi_1 = \psi$.
3. (**Finite extensions as functions on a disc**) Let $G$ be a nonempty region, $K$ a field and $\rho : K \to \operatorname{Mer}(G)$ a ring homomorphism sending $1$ to $1$. If $L$ is a finite extension of $K$ and $U \subseteq G$ is a nonempty open set, then there are an open ball $B \subseteq U$ and a ring homomorphism $\sigma : L \to \operatorname{Mer}(B)$ sending $1$ to $1$ such that $\sigma(a) = \rho(a)|_B$ for every $a \in K$. The homomorphism $\sigma$ is injective. If $K$ is a differential field, $L$ is a differential extension field of $K$ and $\rho$ is a differential homomorphism, then $\sigma$ is a differential homomorphism.
:::

## 직관

$w^2 = z$의 근을 생각합시다. $z = 1$에서 근은 $1$과 $-1$입니다. $z$를 $1$ 가까이에서 조금 움직이면 근도 조금 움직이고, $1$ 가까이의 근과 $-1$ 가까이의 근은 섞이지 않습니다. 그래서 "$1$ 가까이의 근"이라고 하면 함수 하나가 정해집니다. $z = 0$에서는 두 근이 한 점에서 만나므로 가까이의 근이 어느 쪽인지 말할 수 없습니다. 단순근이라는 가정은 이 만남을 막습니다.

근이 새로 생기거나 사라지지 않는다는 것은 루셰 정리가 보장합니다. $w_0$을 둘러싼 작은 원 위에서 다항식의 값이 $0$에서 떨어져 있으면, 계수를 조금 바꾸어도 원 안의 근의 개수는 그대로입니다. 근이 하나라는 것을 알면 그 근을 함수로 삼는 데 고를 것이 없습니다.

(3)은 추상적인 대수적 확대를 진짜 함수로 바꾸는 도구입니다. 체 $L$의 원소는 처음에는 다항식의 근이라는 이름일 뿐이지만, 원판을 작게 잡으면 그 원판 위의 유리형 함수로 볼 수 있습니다. 근의 값이 겹치는 점과 계수의 극만 피하면 되고, 그런 점은 몰려 있지 않으므로 어떤 열린집합 안에서도 피할 수 있습니다.

## 증명

"루셰 (2)"는 [[rouche-theorem|루셰 정리]], "개수 (n)"은 [[number-of-zeros-in-a-disk|원판 안의 영점의 개수]]의 번호이다. 다항식 $Q \in \mathbb{C}[X]$가 정하는 함수, 곧 $w$에서의 값이 $Q(w)$인 함수를 정함수로 본다. 그 도함수의 값은 형식적 도함수의 값 $Q'(w)$이다([[complex-derivative-rules|복소 미분의 법칙]]의 (4)의 (iii)).

:::idea
$w_0$을 중심으로 한 작은 원 위에서 $|P_{z_0}|$의 최솟값은 양수이다. $z$가 $z_0$에 가까우면 $P_z$와 $P_{z_0}$의 차가 이 최솟값보다 작으므로 루셰 정리에 의해 원 안의 근의 개수가 같다. 같은 논법을 다른 점과 더 작은 원에서 되풀이하면 연속이 나오고, $P$의 차를 $z$ 방향과 $w$ 방향으로 나누면 미분이 나온다.
:::

:::hint
$P_{z_0}$의 근은 유한 개입니다. $w_0$ 아닌 근을 피하는 닫힌 원판을 잡고 그 경계에서 $|P_{z_0}|$의 최솟값을 보세요.
:::

:::hint
미분에서는 $0 = P_z(\varphi(z)) - P_b(\varphi(b))$를 $\bigl(P_z(\varphi(z)) - P_b(\varphi(z))\bigr) + \bigl(P_b(\varphi(z)) - P_b(\varphi(b))\bigr)$로 나누세요.
:::

:::hint
(3)에서는 원소를 하나씩 붙이세요. 최소다항식 $m$에 대해 $pm + qm' = 1$인 다항식 $p$, $q$가 있으면, 계수가 모두 정칙인 점에서 $m$의 근은 단순합니다.
:::

:::proof
**1의 증명.** *(가) 근이 하나이다.* 다음을 먼저 보인다. $b \in G$이고 $c$가 $P_b(c) = 0$, $P_b'(c) \ne 0$인 복소수이며 $\varepsilon_2 > 0$이면, $\varepsilon \le \varepsilon_2$인 $\varepsilon > 0$과 $r > 0$이 있어 $B(b, r) \subseteq G$이고, 모든 $z \in B(b, r)$에서 $P_z$의 근이 $B(c, \varepsilon)$에 정확히 하나 있으며 그 근 $w$에서 $P_z'(w) \ne 0$이다.

$P_b$는 $0$이 아니므로 근이 유한 개이다([[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (4)). 따라서 $\varepsilon \le \varepsilon_2$이고 $C(c, \varepsilon)$에 속하는 $P_b$의 근이 $c$뿐인 $\varepsilon > 0$이 있다. $P_b'(c) \ne 0$이므로 [[zeros-of-holomorphic-functions|정칙함수의 영점]]의 (3)의 (iii)에 의해 $c$는 $P_b$의 중복도 $1$인 영점이고, 개수 (1)에 의해 $N(P_b; c, \varepsilon) = 1$이다. 원 $A = \{w : |w - c| = \varepsilon\}$는 유계인 닫힌집합이므로 콤팩트하고([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)), 그 위에서 $P_b$는 $0$이 아니다. 같은 항목의 (4)의 (ii)에 의해 모든 $w \in A$에서 $|P_b(w)| \ge \mu$인 $\mu > 0$이 있다. $M = |c| + \varepsilon + 1$로 두면 $w \in A$이고 $0 \le k \le n - 1$일 때 $|w|^k \le M^n$이다. $a_1, \dots, a_n$은 $b$에서 연속이므로 $r > 0$을 잡아 $B(b, r) \subseteq G$이고 모든 $z \in B(b, r)$에서
$$
M^n \sum_{j=1}^{n} |a_j(z) - a_j(b)| < \mu
$$
이게 한다. $z \in B(b, r)$이고 $w \in A$이면
$$
\begin{aligned}
&|P_z(w) - P_b(w)| \\
&\quad \le \sum_{j=1}^{n} |a_j(z) - a_j(b)|\,|w|^{n-j} \\
&\quad < \mu \le |P_b(w)|
\end{aligned}
$$
이다. 루셰 (2)를 $f = P_b$, $g = P_z - P_b$에 쓰면 $N(P_z; c, \varepsilon) = 1$이다. 개수 (2)의 (iii)에 의해 $B(c, \varepsilon)$에 있는 $P_z$의 근은 정확히 하나이고 중복도는 $1$이다. 그 근을 $w$라 하면 정칙함수의 영점의 (3)의 (ii)에 의해 $P_z'(w) \ne 0$이다.

*(나) 연속.* (가)를 $b = z_0$, $c = w_0$, $\varepsilon_2 = \varepsilon_1$에 쓰면 (i)이 나온다. $\varphi(z_0) = w_0$인 것은 $w_0$이 $B(w_0, \varepsilon)$에 있는 $P_{z_0}$의 근이기 때문이다. $\varphi(z)$는 조건을 만족하는 단 하나의 수이므로 $\varphi$를 정하는 데 고르는 것이 없다. $b \in B(z_0, r)$이고 $\eta > 0$이라 하자. $c = \varphi(b)$는 $P_b$의 단순근이고 $B(w_0, \varepsilon)$의 점이므로, $\varepsilon_2 \le \eta$이고 $B(c, \varepsilon_2) \subseteq B(w_0, \varepsilon)$인 $\varepsilon_2 > 0$이 있다. (가)로 얻은 $\varepsilon' \le \varepsilon_2$와 $r' > 0$을, $r'$을 줄여 $B(b, r') \subseteq B(z_0, r)$이게 잡는다. $z \in B(b, r')$이면 $B(c, \varepsilon')$에 $P_z$의 근이 있고, 그것은 $B(w_0, \varepsilon)$에 있는 $P_z$의 근이므로 $\varphi(z)$이다. 따라서 $|\varphi(z) - \varphi(b)| < \varepsilon' \le \eta$이다. 곧 $\varphi$는 $b$에서 연속이다.

*(다) 미분.* $b \in B(z_0, r)$, $c = \varphi(b)$라 하자. [[complex-derivative|복소 미분]]의 (2)의 (ii)에 의해 $j = 1, \dots, n$마다 $b$에서 연속인 $\alpha_j : G \to \mathbb{C}$가 있어 $a_j(z) - a_j(b) = \alpha_j(z)(z - b)$이고 $\alpha_j(b) = a_j'(b)$이다. $P_b(X) = (X - c)R$인 $R \in \mathbb{C}[X]$를 잡으면 $R(c) = P_b'(c) \ne 0$이다. $z \in B(z_0, r)$에서 $P_z(\varphi(z)) = 0$이므로
$$
\begin{aligned}
0 &= \bigl(P_z(\varphi(z)) - P_b(\varphi(z))\bigr) \\
&\quad + P_b(\varphi(z)) \\
&= (z - b)\sum_{j=1}^{n} \alpha_j(z)\,\varphi(z)^{n-j} \\
&\quad + \bigl(\varphi(z) - \varphi(b)\bigr)R(\varphi(z))
\end{aligned}
$$
이다. $z$에서의 값이 $R(\varphi(z))$인 함수는 $b$에서 연속이고 $b$에서의 값이 $0$이 아니므로, $b$를 중심으로 하는 어떤 열린 공 $V \subseteq B(z_0, r)$ 위에서 $0$이 아니다. $V$에서
$$
\begin{aligned}
&\varphi(z) - \varphi(b) = \theta(z)(z - b), \\
&\theta(z) = -\frac{\sum_{j=1}^{n} \alpha_j(z)\,\varphi(z)^{n-j}}{R(\varphi(z))}
\end{aligned}
$$
이고 $\theta$는 $b$에서 연속이다([[continuity-of-complex-operations|복소수의 연산의 연속]]). 복소 미분의 (2)의 (i)과 (4)에 의해 $\varphi$는 $b$에서 미분가능하고 $\varphi'(b) = \theta(b)$이다. $\alpha_j(b) = a_j'(b)$이고 $R(\varphi(b)) = R(c) = P_b'(\varphi(b))$이므로 양쪽에 이 값을 곱하면 (ii)의 식이다.

**2의 증명.** $b \in U$라 하자. (1)을 $z_0 = b$, $w_0 = \psi(b)$에 써서 $\varepsilon$, $r$, $\varphi$를 얻는다. $\psi$는 연속이므로 $B(b, r') \subseteq U$이고 $r' \le r$이며 모든 $z \in B(b, r')$에서 $\psi(z) \in B(\psi(b), \varepsilon)$인 $r' > 0$이 있다. 이 $z$에서 $\psi(z)$는 $B(\psi(b), \varepsilon)$에 있는 $P_z$의 근이므로 $\psi(z) = \varphi(z)$이다. 따라서 $\psi$는 $B(b, r')$에서 정칙이다. $b$는 아무 점이므로 $\psi$는 정칙함수이다. $\psi_1(b) = \psi(b)$이면 $\psi_1$도 $b$를 중심으로 하는 어떤 열린 공에서 같은 $\varphi$와 같으므로, 두 함수는 비어 있지 않은 열린집합에서 같다. $U$가 영역이므로 [[identity-theorem|일치 정리]]의 (3)에 의해 $\psi_1 = \psi$이다.

**3의 증명.** $\operatorname{Mer}(G)$의 표수가 $0$이고 $\rho$가 $1$을 $1$로 보내므로 $K$의 표수도 $0$이다. 체에서 나가고 $1$을 $1$로 보내는 환 준동형은 단사이다(확대체의 (3)).

*원소 하나를 붙일 때.* $L = K(\gamma)$이고 $\gamma$가 $K$ 위에서 대수적이라 하자. $m = X^n + c_1X^{n-1} + \cdots + c_n$을 $\gamma$의 $K$ 위의 최소다항식이라 하면 $n \ge 1$이다. 형식적 도함수의 (5)에 의해 $m'$은 $0$이 아니고 차수가 $n - 1$이므로, [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 (3)의 (ii)에 의해 $m'(\gamma) \ne 0$이다. $K(\gamma)$의 원소는 $\gamma$의 다항식이므로([[simple-algebraic-extension|단순 대수적 확대]]의 (1)) $q(\gamma)m'(\gamma) = 1$인 $q \in K[X]$가 있다. $\gamma$는 $1 - qm'$의 근이므로 대수적 원소와 최소다항식의 (4)에 의해 $pm + qm' = 1$인 $p \in K[X]$가 있다.

유리형 함수의 체의 (5)에 의해, $m$, $p$, $q$의 모든 계수의 $\rho$에 의한 상이 모든 점에서 정칙인 열린 공 $B_1 \subseteq U$가 있다. $a_j = \rho(c_j)|_{B_1}$로 두고 $B_1$의 점 $z$에서 $P_z$를 진술처럼 정한다. $z$에서의 값을 주는 준동형으로 $m$, $p$, $q$의 계수를 옮긴 다항식을 $P_z$, $p_z$, $q_z$라 하면, 그 준동형이 $1$을 $1$로 보내므로 $p_zP_z + q_zP_z' = 1$이다(대입 준동형의 (3), 형식적 도함수의 (7)). 따라서 $P_z(w) = 0$이면 $P_z'(w) \ne 0$이다. $z_0$을 $B_1$의 중심이라 하자. $n \ge 1$이므로 [[fundamental-theorem-of-algebra|대수학의 기본정리]]에 의해 $P_{z_0}$의 근 $w_0$이 있다. (1)을 $G$ 대신 $B_1$에 쓰면 열린 공 $B = B(z_0, r) \subseteq B_1$과 정칙함수 $\varphi : B \to \mathbb{C}$가 있어 모든 $z \in B$에서 $P_z(\varphi(z)) = 0$이다. $\varphi \in \operatorname{Mer}(B)$이고, 유리형 함수의 체의 (1)의 (ii)에 의해 $\operatorname{Mer}(B)$에서
$$
\begin{aligned}
&\varphi^n + (\rho(c_1)|_B)\varphi^{n-1} \\
&\quad + \cdots + \rho(c_n)|_B = 0
\end{aligned}
$$
이다. $a$를 $\rho(a)|_B$로 보내는 함수 $\sigma_0 : K \to \operatorname{Mer}(B)$는 단사인 환 준동형이고, $K$에서 그 상으로의 환 동형사상이다. $\varphi$는 $m$의 계수를 $\sigma_0$으로 옮긴 다항식의 근이므로, [[isomorphism-extension-to-simple-extension|단순 확대로의 동형 연장]]의 (3)에 의해 $K$ 위에서 $\sigma_0$과 같고 $\gamma$를 $\varphi$로 보내는 환 준동형 $\sigma : K(\gamma) \to \operatorname{Mer}(B)$가 있다.

*일반의 경우.* [[finite-extension-is-algebraic|유한 확대와 대수적 확대]]의 (5)와 (1)의 (i)에 의해 $k \ge 0$과 $L$의 부분체의 열 $K = L_0 \subseteq \cdots \subseteq L_k = L$이 있어 $L_i = L_{i-1}(\gamma_i)$이고 $\gamma_i$는 $L_{i-1}$ 위에서 대수적이다. $i$에 대한 귀납법으로, 열린 공 $B_i \subseteq U$와 $1$을 $1$로 보내는 환 준동형 $\sigma_i : L_i \to \operatorname{Mer}(B_i)$로서 $K$에서 $\rho$와 $B_i$로의 제한의 합성과 같은 것이 있음을 보인다. $i = 0$이면 $U$에 포함되는 아무 열린 공 $B_0$과 $\sigma_0(a) = \rho(a)|_{B_0}$이면 된다. $B_{i-1}$과 $\sigma_{i-1}$이 있으면, 열린 공 $B_{i-1}$은 비어 있지 않은 영역이므로 원소 하나를 붙이는 경우를 $G = U = B_{i-1}$, $\rho = \sigma_{i-1}$, $L_i = L_{i-1}(\gamma_i)$에 쓴다. 얻은 $B_i \subseteq B_{i-1}$과 $\sigma_i$는 $a \in K$에서 $\sigma_i(a) = \sigma_{i-1}(a)|_{B_i} = \rho(a)|_{B_i}$이다. $i = k$에서 $B = B_k$, $\sigma = \sigma_k$이다.

*미분.* $\rho$가 미분 준동형이면 $a \in K$에서 $\sigma(a') = \rho(a)'|_B = \sigma(a)'$이다. $L$의 모든 원소는 $K$ 위에서 대수적이고 표수가 $0$이므로, [[derivation-on-a-finite-extension|유한 확대로 늘인 미분]]의 (3)을 $K_1 = L_1 = \operatorname{Mer}(B)$에 쓰면 $\sigma$는 미분 준동형이다.
:::

## 예시와 반례

:::example[제곱근의 도함수]
$n = 2$, $a_1 = 0$, $a_2(z) = -z$이면 $P_z = X^2 - z$입니다. $z_0 = 1$, $w_0 = 1$은 단순근이므로 $1$ 가까이에서 $\varphi(z)^2 = z$, $\varphi(1) = 1$인 정칙함수 $\varphi$가 있습니다. $a_2' = -1$이고 $P_z'(\varphi(z)) = 2\varphi(z)$이므로 (1)의 식은 $2\varphi(z)\varphi'(z) = 1$, 곧 $\varphi'(z) = \dfrac{1}{2\varphi(z)}$입니다.
:::

:::example[차수가 1 인 경우]
$n = 1$이면 $P_z = X + a_1(z)$이고 $P_z' = 1$입니다. 근은 언제나 단순하고 $\varphi = -a_1$입니다. (1)의 식은 $\varphi'(z) = -a_1'(z)$로, 직접 미분한 것과 같습니다.
:::

:::counterexample[중근에서는 연속인 근이 없을 수 있다]
$P_z = X^2 - z$에서 $z_0 = 0$이면 $w_0 = 0$은 중근입니다. $B(0, r)$에서 연속이고 $\psi(z)^2 = z$인 함수 $\psi$는 어떤 $r > 0$에서도 없습니다. 있다면 $B(0, r) - \{0\}$으로 제한한 것이 $\{z : |z| = r/2\}$를 포함하고 $0$을 뺀 열린집합 위의 연속인 제곱근인데, [[holomorphic-logarithm-and-roots|정칙 로그와 정칙 거듭제곱근]]의 (7)의 (ii)에 의해 그런 것은 없습니다. 중근이면 언제나 없는 것은 아닙니다. $P_z = X^2 - z^2$에서는 $\psi(z) = z$가 있습니다.
:::

:::counterexample[영역 전체에서는 유한 확대를 넣지 못할 수 있다]
$G = \mathbb{C} - \{0\}$이고 $K = \mathbb{C}(z) \subseteq \operatorname{Mer}(G)$, $L = K(\gamma)$, $\gamma^2 = z$라 합시다. $K$의 원소를 고정하는 환 준동형 $\sigma : L \to \operatorname{Mer}(G)$가 있으면 $g = \sigma(\gamma)$는 $g^2 = z$를 만족합니다. $g$가 $G$에서 극을 가지면 $g^2$도 그 점에서 극을 가지므로 $g$는 정칙입니다. 그러면 $g$는 $G$ 위의 연속인 제곱근인데 그런 것은 없습니다. (3)에서 $B$로 줄이는 일을 생략할 수 없습니다.
:::

## 확인 질문

:::check[유한 확대를 원판 위의 함수로 바꾸는 준동형은 하나뿐인가?]
아닙니다. 원판 $B$를 같게 두어도 근 $w_0$을 다르게 잡으면 다른 준동형이 됩니다. $L = \mathbb{C}(z)(\gamma)$, $\gamma^2 = z$이고 $B = B(1, 1)$이면 $\gamma$를 두 제곱근 $\varphi$와 $-\varphi$ 어느 쪽으로 보내도 됩니다. (3)은 하나가 있다는 것만 말합니다.
:::

:::check[계수의 도함수가 모두 0 이면 단순근을 따라간 함수는 어떤 함수인가?]
(1)의 식에서 오른쪽이 $0$이고 $P_z'(\varphi(z)) \ne 0$이므로 $\varphi' = 0$이고, $\varphi$는 원판 위의 상수함수 $w_0$입니다. 원판 $B(z_0, r)$에서 계수가 상수이면 다항식이 움직이지 않으므로 근도 움직이지 않습니다.
:::
