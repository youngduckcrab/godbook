---
title: 이중 덮개의 코호몰로지 완전열
title_en: The Cohomology Sequence of a Double Cover
aliases: [이중 덮개, 이중 덮개의 류, 전이 준동형, 전이 완전열, 판 고르기, double cover, transfer, transfer sequence, class of a double cover]
kind: theorem
field: algebraic-topology
msc: ["55N45", "55M35", "57M10"]
level: grad
summary: "판이 둘인 피복에서 두 점을 맞바꾸는 사상이 주어지면, 법 2 계수의 세 코호몰로지를 잇는 긴 완전열이 있고 그 연결 준동형은 1차 류 하나를 곱하는 것임을 코사슬의 식으로 증명한다. 그 1차 류는 닫힌 경로의 들어올림이 닫히는지를 재며, 이 류가 0으로 당겨지는 사상만 덮개로 들어올려짐을 보인다."
requires: [integers-modulo-n, covering-map, path-lifting, lifting-criterion, fundamental-group, induced-homomorphism, continuous-path, path-connected-space, locally-path-connected-space, contractible-space, realization-of-a-simplex-is-contractible, convex-set, short-exact-sequence-of-chain-complexes, long-exact-homology-sequence, singular-simplex-and-chain-complex, singular-cohomology, cup-product, unit-sphere-in-rn, sphere-is-simply-connected, orbit-space-examples]
proof: full
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "38 Applications 의 Theorem 38.9 의 증명, p. 114, 68 Integration, Gysin, Euler, Thom 의 Gysin 완전열, p. 212"
    checked: original
    note: "출처의 Gysin 완전열은 올이 구면인 올뭉치에 대한 것이고, 연결 준동형이 류 하나를 곱하는 것이라는 꼴이 (4)와 같다. 출처는 스펙트럼 열에서 얻고, 이 항목은 올이 두 점인 경우를 단체의 들어올림과 코사슬의 식으로 직접 증명한다. 114쪽의 증명은 구면의 대척점을 잇는 경로가 실사영공간의 1차 호몰로지를 생성한다는 것을 쓰고, (3)의 (ii)는 그런 경로에서 류의 값이 1 이라는 것을 일반의 이중 덮개에서 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
계수는 모두 [[integers-modulo-n|법 2의 정수]] $\mathbb{Z}_2$이고 $p$, $n$은 정수이며 $n \ge 0$이다. $X$, $X'$, $Y$, $Y'$, $Z$는 위상공간이다. 코사슬, 코경계 사상 $d^p$, $f^\sharp$와 $f^*$, 평가는 [[singular-cohomology|특이 코호몰로지]]의 것이고 $C^p(X) = C^p(X; \mathbb{Z}_2)$, $H^p(X) = H^p(X; \mathbb{Z}_2)$로 쓴다. 컵곱은 [[cup-product|컵곱과 코호몰로지 환]], 특이 단체와 꼭짓점 $v_i$는 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 것이다. 피복 사상과 들어올림은 [[covering-map|피복 사상]]의 것이다. 공간의 각 점에서 값을 정한 함수는 연속이 아니어도 $0$-코사슬이다.

**이중 덮개.** $q : Y \to X$가 피복 사상이고 $\tau : Y \to Y$가 연속이며, 모든 $y \in Y$에서
$$
\begin{gathered}
\tau(y) \ne y, \\
q^{-1}(\{q(y)\}) = \{y, \tau(y)\}
\end{gathered}
$$
일 때 $(q, \tau)$를 $X$의 **이중 덮개**(double cover)라 한다. 그러면 $q \circ \tau = q$이고 $\tau \circ \tau$는 항등함수이다. 모든 $y \in Y$에서
$$
\lambda(\tau(y)) = \lambda(y) + 1
$$
인 함수 $\lambda : Y \to \mathbb{Z}_2$를 이 이중 덮개의 **판 고르기**라 한다. 섬유마다 두 점 가운데 하나를 정하는 것과 같고, 연속이 아니어도 된다. 아래에서 이중 덮개는 판 고르기가 하나 주어진 것만 다룬다.

**표준 이중 덮개.** $n \ge 1$이면 $q_n : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$은 [[orbit-space-examples|작용으로 얻는 피복의 예]]의 (3)의 몫사상이다. $\mathbb{S}^0 = \{1, -1\}$의 두 점을 한 점으로 보내는 함수를 $q_0$, 그 한 점 공간을 $\mathbb{R}\mathrm{P}^0$으로 쓴다. $\tau(x) = -x$이고, $x \in \mathbb{S}^n$의 $0$이 아닌 첫 좌표가 양수이면 $\lambda_n(x) = 1$, 음수이면 $\lambda_n(x) = 0$이다.

다음이 성립한다. (1)–(4)에서 $(q, \tau)$는 $X$의 이중 덮개이고 $\lambda$는 판 고르기이다.

1. (단체의 들어올림) $p \ge 0$이고 $\sigma \in \operatorname{Sing}_p(X)$이면 $q \circ \tilde\sigma = \sigma$인 $\tilde\sigma \in \operatorname{Sing}_p(Y)$는 정확히 둘 있다. 하나를 $\tilde\sigma$라 하면 다른 하나는 $\tau \circ \tilde\sigma$이다.
2. (전이 준동형과 짧은 완전열) $f \in C^p(Y)$에 대하여
   $$
   (q_!f)(\sigma) = f(\tilde\sigma) + f(\tau \circ \tilde\sigma)
   $$
   로 정한 $q_! : C^p(Y) \to C^p(X)$는 $\tilde\sigma$를 어느 것으로 잡아도 같고, 코경계 사상과 맞바뀌며,
   $$
   \begin{aligned}
   0 \to C^p(X) &\xrightarrow{\ q^\sharp\ } C^p(Y) \\
   &\xrightarrow{\ q_!\ } C^p(X) \to 0
   \end{aligned}
   $$
   은 모든 $p$에서 짧은 완전열이다. $q_!$와 그것이 유도하는 $H^p(Y) \to H^p(X)$를 모두 **전이 준동형**(transfer)이라 하고 $q_!$로 쓴다.
3. (이중 덮개의 류) $\sigma \in \operatorname{Sing}_1(X)$에서의 값이
   $$
   c_\lambda(\sigma) = \lambda(\tilde\sigma(v_0)) + \lambda(\tilde\sigma(v_1))
   $$
   인 $c_\lambda \in C^1(X)$는 잘 정해지는 코사이클이고, 그 류 $w_q = [c_\lambda] \in H^1(X)$는 판 고르기 $\lambda$에 달려 있지 않다. $w_q$를 이중 덮개의 **류**라 한다.
   - (i) $q^*w_q = 0$이다.
   - (ii) $\gamma$가 $X$의 닫힌 [[continuous-path|연속 경로]]이고 $[\gamma] \in H_1(X; \mathbb{Z}_2)$가 그것을 $1$-단체로 본 순환의 류이면, $\langle w_q, [\gamma] \rangle$는 $\gamma$의 들어올림이 닫힌 경로일 때 $0$이고 닫힌 경로가 아닐 때 $1$이다.
   - (iii) $w_q = 0$인 것은 정확히 $Y$의 경로 성분마다 일정한 판 고르기가 있을 때이다. $Y$가 공집합이 아닌 [[path-connected-space|경로연결 공간]]이면 $w_q \ne 0$이다.
4. (긴 완전열)
   $$
   \begin{gathered}
   \cdots \to H^p(X) \xrightarrow{\ q^*\ } H^p(Y) \\
   \xrightarrow{\ q_!\ } H^p(X) \xrightarrow{\ w_q \smile\ } H^{p+1}(X) \\
   \xrightarrow{\ q^*\ } H^{p+1}(Y) \to \cdots
   \end{gathered}
   $$
   은 모든 자리에서 완전하다. 가운데의 연결 준동형은 $a$를 $w_q \smile a$로 보낸다.
5. (자연성) $(q, \tau)$와 $(q', \tau')$이 $X$와 $X'$의 이중 덮개이고 판 고르기가 있으며, 연속함수 $\tilde g : Y \to Y'$과 $g : X \to X'$이 $q' \circ \tilde g = g \circ q$와 $\tilde g \circ \tau = \tau' \circ \tilde g$를 만족한다고 하자. 그러면 $g^*w_{q'} = w_q$이고, 모든 $p$에서 $H^p(Y') \to H^p(X)$의 준동형으로서 $q_! \circ \tilde g^* = g^* \circ q'_!$이다.
6. (들어올림) $Z$가 공집합이 아니고 경로연결이며 국소 경로연결이라 하자. 연속함수 $g : Z \to X$의 $q$를 통한 들어올림이 있는 것은 정확히 $g^*w_q = 0$일 때이다.
7. (표준 이중 덮개) 모든 $n \ge 0$에서 $(q_n, \tau)$는 $\mathbb{R}\mathrm{P}^n$의 이중 덮개이고 $\lambda_n$은 그 판 고르기이다. 그 류를 $w_n \in H^1(\mathbb{R}\mathrm{P}^n)$으로 쓴다. $w_0 = 0$이고, $n \ge 1$이면 $w_n \ne 0$이다.
:::

:::english
All coefficients are $\mathbb{Z}_2$, $p$ and $n \ge 0$ are integers and $X$, $X'$, $Y$, $Y'$, $Z$ are topological spaces. Write $C^p(X) = C^p(X; \mathbb{Z}_2)$ and $H^p(X) = H^p(X; \mathbb{Z}_2)$. Cochains, evaluation, cup products, singular simplices with vertices $v_i$, covering maps and lifts are as in their entries. A function on the points of a space, continuous or not, is a $0$-cochain.

**Double covers.** Let $q : Y \to X$ be a covering map and $\tau : Y \to Y$ a continuous map such that for all $y \in Y$
$$
\begin{gathered}
\tau(y) \ne y, \\
q^{-1}(\{q(y)\}) = \{y, \tau(y)\}.
\end{gathered}
$$
Then $(q, \tau)$ is called a **double cover** of $X$. It follows that $q \circ \tau = q$ and that $\tau \circ \tau$ is the identity. A function $\lambda : Y \to \mathbb{Z}_2$ with
$$
\lambda(\tau(y)) = \lambda(y) + 1
$$
for all $y \in Y$ is called a **choice of sheets**. It amounts to choosing one of the two points of each fibre, and it need not be continuous. Below, only double covers with a given choice of sheets are considered.

**Standard double covers.** For $n \ge 1$, $q_n : \mathbb{S}^n \to \mathbb{R}\mathrm{P}^n$ is the quotient map. The map of the two points of $\mathbb{S}^0 = \{1, -1\}$ to a single point is written $q_0$, and that one-point space is written $\mathbb{R}\mathrm{P}^0$. Here $\tau(x) = -x$, and $\lambda_n(x)$ is $1$ if the first nonzero coordinate of $x \in \mathbb{S}^n$ is positive and $0$ if it is negative.

The following hold. In (1)–(4), $(q, \tau)$ is a double cover of $X$ and $\lambda$ a choice of sheets.

1. (Lifts of simplices) If $p \ge 0$ and $\sigma \in \operatorname{Sing}_p(X)$, there are exactly two $\tilde\sigma \in \operatorname{Sing}_p(Y)$ with $q \circ \tilde\sigma = \sigma$. If $\tilde\sigma$ is one of them, the other is $\tau \circ \tilde\sigma$.
2. (Transfer and short exact sequence) For $f \in C^p(Y)$ the formula
   $$
   (q_!f)(\sigma) = f(\tilde\sigma) + f(\tau \circ \tilde\sigma)
   $$
   does not depend on the choice of $\tilde\sigma$ and defines $q_! : C^p(Y) \to C^p(X)$, which commutes with the coboundary maps. For all $p$
   $$
   \begin{aligned}
   0 \to C^p(X) &\xrightarrow{\ q^\sharp\ } C^p(Y) \\
   &\xrightarrow{\ q_!\ } C^p(X) \to 0
   \end{aligned}
   $$
   is a short exact sequence. Both $q_!$ and the induced $H^p(Y) \to H^p(X)$ are called the **transfer** and written $q_!$.
3. (The class of a double cover) The cochain $c_\lambda \in C^1(X)$ with value
   $$
   c_\lambda(\sigma) = \lambda(\tilde\sigma(v_0)) + \lambda(\tilde\sigma(v_1))
   $$
   at $\sigma \in \operatorname{Sing}_1(X)$ is a well-defined cocycle, and its class $w_q = [c_\lambda] \in H^1(X)$ does not depend on the choice of sheets $\lambda$. It is called the **class** of the double cover.
   - (i) $q^*w_q = 0$.
   - (ii) Let $\gamma$ be a closed path in $X$ and $[\gamma] \in H_1(X; \mathbb{Z}_2)$ the class of the cycle it gives as a $1$-simplex. Then $\langle w_q, [\gamma] \rangle$ is $0$ if a lift of $\gamma$ is closed, and $1$ if it is not.
   - (iii) $w_q = 0$ if and only if there is a choice of sheets that is constant on every path component of $Y$. If $Y$ is nonempty and path connected, then $w_q \ne 0$.
4. (Long exact sequence) The sequence
   $$
   \begin{gathered}
   \cdots \to H^p(X) \xrightarrow{\ q^*\ } H^p(Y) \\
   \xrightarrow{\ q_!\ } H^p(X) \xrightarrow{\ w_q \smile\ } H^{p+1}(X) \\
   \xrightarrow{\ q^*\ } H^{p+1}(Y) \to \cdots
   \end{gathered}
   $$
   is exact everywhere. The connecting homomorphism in the middle sends $a$ to $w_q \smile a$.
5. (Naturality) Let $(q, \tau)$ and $(q', \tau')$ be double covers of $X$ and $X'$ having choices of sheets, and let continuous maps $\tilde g : Y \to Y'$ and $g : X \to X'$ satisfy $q' \circ \tilde g = g \circ q$ and $\tilde g \circ \tau = \tau' \circ \tilde g$. Then $g^*w_{q'} = w_q$, and $q_! \circ \tilde g^* = g^* \circ q'_!$ as homomorphisms $H^p(Y') \to H^p(X)$ for all $p$.
6. (Lifting) Let $Z$ be nonempty, path connected and locally path connected. A continuous map $g : Z \to X$ has a lift through $q$ if and only if $g^*w_q = 0$.
7. (Standard double covers) For all $n \ge 0$, $(q_n, \tau)$ is a double cover of $\mathbb{R}\mathrm{P}^n$ and $\lambda_n$ is a choice of sheets. Its class is written $w_n \in H^1(\mathbb{R}\mathrm{P}^n)$. We have $w_0 = 0$, and $w_n \ne 0$ for $n \ge 1$.
:::

## 직관

점마다 그 위에 두 점이 놓인 공간을 생각합시다. 아래에서 닫힌 길을 따라 한 바퀴 돌면 위에서는 제자리로 돌아오거나 짝이 되는 점에 도착합니다. 앞의 경우를 $0$, 뒤의 경우를 $1$로 적은 것이 류 $w_q$입니다. 원의 $z^2$ 피복에서는 한 바퀴의 값이 $1$입니다.

이 값을 코사슬로 적으려면 닫히지 않은 길에도 값을 주어야 합니다. 그래서 섬유마다 두 점 가운데 하나를 표시해 두고, 길을 들어올렸을 때 시작점과 끝점의 표시가 같은지 다른지를 봅니다. 표시는 연속일 필요가 없고, 바꾸어도 류는 같습니다. 구면에서는 $0$이 아닌 첫 좌표의 부호로 표시하면 되므로 식으로 하나를 정할 수 있습니다.

법 2로 세는 까닭은 (2)에 있습니다. 위의 단체에서 잰 값 $f$를 아래로 내리려면 두 들어올림의 값을 더하면 되는데, 아래에서 온 값을 올렸다가 내리면 $2$배가 됩니다. 법 2에서는 이것이 $0$이고, 그래서 세 코사슬 복합체가 짧은 완전열을 이룹니다.

(4)의 연결 준동형이 곱이 되는 것은 계산의 결과입니다. 아래의 코사이클 $g$를 위로 올릴 때 "시작점이 표시된 단체에서만 $g$"라고 정하면, 코경계를 취할 때 시작점이 바뀌는 면은 첫 꼭짓점을 뺀 면 하나뿐입니다. 시작점 $v_0$과 $v_1$의 표시가 다를 때만 그 면에서 잰 $g$의 값이 남으므로, 첫 변에서 $c_\lambda$를 재고 나머지 면에서 $g$를 잰 값, 곧 컵곱이 됩니다.

## 증명

:::idea
단체는 단일연결이므로 들어올림이 정확히 둘이다. 짧은 완전열은 거기서 나오고, 연결 준동형은 판 고르기로 만든 올림 $s(g)(\rho) = \lambda(\rho(v_0))g(q \circ \rho)$의 코경계를 계산해 얻는다.
:::

:::hint
$q_!f = 0$이면 $f$는 $\tilde\sigma$와 $\tau \circ \tilde\sigma$에서 같은 값을 갖는다. 법 2에서 그렇다.
:::

:::hint
두 판 고르기 $\lambda$, $\lambda'$의 합 $\lambda + \lambda'$은 $\tau$로 바뀌지 않는다.
:::

:::hint
(6)에서는 $Z$의 닫힌 경로 $\gamma$마다 $g \circ \gamma$의 들어올림이 닫히는지를 (3)의 (ii)로 읽는다.
:::

:::proof
$q(\tau(y)) = q(y)$인 것은 $\tau(y) \in q^{-1}(\{q(y)\})$에서 나온다. $\tau(\tau(y))$는 $\{y, \tau(y)\}$의 원소이고 $\tau(y)$가 아니므로 $y$이다.

**(1).** $\Delta^p$는 공집합이 아닌 [[convex-set|볼록집합]]이므로 [[realization-of-a-simplex-is-contractible|축약가능]]하고, 따라서 단일연결이다([[contractible-space|축약가능한 공간]]의 (2)). 열린 공과 $\Delta^p$의 교집합도 볼록이므로 경로연결이고, $\Delta^p$는 [[locally-path-connected-space|국소 경로연결]]이다. $q$는 전사이므로 $q^{-1}(\{\sigma(v_0)\}) = \{y_0, \tau(y_0)\}$인 $y_0$이 있다. [[lifting-criterion|들어올림 판정법]]의 (4)에 의해 $v_0$을 $y_0$으로 보내는 들어올림과 $\tau(y_0)$으로 보내는 들어올림이 정확히 하나씩 있다. 들어올림은 $v_0$을 이 두 점 가운데 하나로 보내므로 모두 둘이다. $\tilde\sigma(v_0) = y_0$이면 $\tau \circ \tilde\sigma$는 들어올림이고 $v_0$을 $\tau(y_0)$으로 보내므로 다른 하나이다.

**(2).** $p < 0$이면 모두 영가군이다. $p \ge 0$이라 하자. 두 들어올림을 바꾸어도 합은 같으므로 $q_!$가 정해진다. $\tilde\sigma$가 $\sigma \in \operatorname{Sing}_{p+1}(X)$의 들어올림이면 $\tilde\sigma \circ \delta^{p+1}_i$와 $\tau \circ \tilde\sigma \circ \delta^{p+1}_i$는 $\sigma \circ \delta^{p+1}_i$의 두 들어올림이다. 이것을 $i$에 걸쳐 더하면 $q_!(d^pf) = d^p(q_!f)$이다. $q^\sharp$도 코경계 사상과 맞바뀐다.

*단사.* 모든 $\sigma$는 $q \circ \tilde\sigma$의 꼴이므로, $q^\sharp g = 0$이면 $g(\sigma) = (q^\sharp g)(\tilde\sigma) = 0$이다. *가운데.* $(q_!q^\sharp g)(\sigma) = g(\sigma) + g(\sigma) = 0$이다. 거꾸로 $q_!f = 0$이면 $f(\tilde\sigma) = f(\tau \circ \tilde\sigma)$이므로 $g(\sigma) = f(\tilde\sigma)$로 $g \in C^p(X)$가 잘 정해지고, 모든 $\rho \in \operatorname{Sing}_p(Y)$는 $q \circ \rho$의 들어올림이므로 $f = q^\sharp g$이다. *전사.* $g \in C^p(X)$에 대하여 $\rho \in \operatorname{Sing}_p(Y)$에서
$$
s(g)(\rho) = \lambda(\rho(v_0))\,g(q \circ \rho)
$$
인 $s(g) \in C^p(Y)$를 두면
$$
\begin{aligned}
&(q_!s(g))(\sigma) \\
&\quad = \bigl(\lambda(\tilde\sigma(v_0)) + \lambda(\tau(\tilde\sigma(v_0)))\bigr)g(\sigma) \\
&\quad = g(\sigma)
\end{aligned}
$$
이다.

**(3).** $\tilde\sigma$를 $\tau \circ \tilde\sigma$로 바꾸면 두 항에 $1$씩 더해지므로 합은 같고 $c_\lambda$는 잘 정해진다. $\rho \in \operatorname{Sing}_1(Y)$에서 $(q^\sharp c_\lambda)(\rho) = \lambda(\rho(v_0)) + \lambda(\rho(v_1)) = (d^0\lambda)(\rho)$이므로
$$
q^\sharp c_\lambda = d^0\lambda
$$
이다. $q^\sharp(d^1c_\lambda) = d^1d^0\lambda = 0$이고 $q^\sharp$는 단사이므로 $c_\lambda$는 코사이클이다. 위 식은 (i)도 준다. $\lambda'$도 판 고르기이면 $\lambda + \lambda'$은 $y$와 $\tau(y)$에서 같은 값을 가지므로 어떤 $u \in C^0(X)$에 대하여 $q^\sharp u = \lambda + \lambda'$이고, $q^\sharp(c_\lambda + c_{\lambda'}) = d^0q^\sharp u = q^\sharp d^0u$에서 $c_\lambda + c_{\lambda'} = d^0u$이다.

(ii) $\gamma$를 $1$-단체로 보면 그 들어올림 $\tilde\sigma$는 $\gamma$의 한 들어올림 $\tilde\gamma$이고([[path-lifting|경로 들어올림]]의 (1)) $\tilde\gamma(0)$과 $\tilde\gamma(1)$은 같은 섬유에 든다. 둘이 같으면 $c_\lambda$의 값은 $0$이고, 다르면 $\tilde\gamma(1) = \tau(\tilde\gamma(0))$이므로 $1$이다. 다른 들어올림 $\tau \circ \tilde\gamma$가 닫히는 것도 $\tilde\gamma$가 닫히는 것과 같다.

(iii) 판 고르기 $\mu$가 경로 성분마다 일정하면 단체의 두 끝점은 같은 경로 성분에 드므로 $c_\mu = 0$이고 $w_q = 0$이다. 거꾸로 $c_\lambda = d^0u$이면 $\mu = \lambda + q^\sharp u$는 판 고르기이고 $d^0\mu = q^\sharp c_\lambda + q^\sharp d^0u = 0$이다. 따라서 $\mu$는 $1$-단체의 두 끝점에서 같은 값을 갖고, 경로 성분마다 일정하다. $Y$가 경로연결이고 $y \in Y$이면 경로 성분마다 일정한 함수는 $y$와 $\tau(y)$에서 같은 값을 가지므로 판 고르기가 아니다.

**(4).** (2)의 짧은 완전열을 위첨자 차수의 부호를 바꾼 [[short-exact-sequence-of-chain-complexes|사슬 복합체의 짧은 완전열]]로 보고 [[long-exact-homology-sequence|긴 완전열]]을 쓴다. 남은 것은 연결 준동형의 계산이다. $g \in Z^p(X)$, $p \ge 0$이라 하자. $q_!s(g) = g$이므로 $[g]$의 연결 준동형의 값은 $q^\sharp k = d^ps(g)$인 $k \in Z^{p+1}(X)$의 류이다. $\rho \in \operatorname{Sing}_{p+1}(Y)$라 하고 $\delta_i = \delta^{p+1}_i$로 줄여 쓴다. 면 $\rho \circ \delta_0$의 첫 꼭짓점은 $\rho(v_1)$이고, $i \ge 1$이면 $\rho \circ \delta_i$의 첫 꼭짓점은 $\rho(v_0)$이다. 그러므로
$$
\begin{aligned}
&(d^ps(g))(\rho) \\
&= \lambda(\rho(v_1))\,g(q \circ \rho \circ \delta_0) \\
&\quad + \lambda(\rho(v_0)) \sum_{i=1}^{p+1} g(q \circ \rho \circ \delta_i)
\end{aligned}
$$
이다. $d^pg = 0$이므로 $\sum_{i=1}^{p+1} g(q \circ \rho \circ \delta_i) = g(q \circ \rho \circ \delta_0)$이고(법 2에서 $-1 = 1$이다), 따라서 값은
$$
\begin{aligned}
&\bigl(\lambda(\rho(v_0)) + \lambda(\rho(v_1))\bigr) g(q \circ \rho \circ \delta_0) \\
&= c_\lambda((q \circ \rho)_{\le 1})\, g((q \circ \rho)_{\ge 1}) \\
&= (q^\sharp(c_\lambda \smile g))(\rho)
\end{aligned}
$$
이다. 첫 변 $(q \circ \rho)_{\le 1}$의 들어올림으로 $\rho_{\le 1}$을 썼다. 따라서 $k = c_\lambda \smile g$이고 값은 $w_q \smile [g]$이다. $p < 0$이면 $H^p(X)$가 영가군이고, $p = -1$일 때 $H^0(X) \to H^0(Y)$가 단사라는 것도 같은 완전열이 준다.

**(5).** $\lambda'$이 $(q', \tau')$의 판 고르기이면 $\lambda'(\tilde g(\tau(y))) = \lambda'(\tau'(\tilde g(y))) = \lambda'(\tilde g(y)) + 1$이므로 $\lambda' \circ \tilde g$는 $(q, \tau)$의 판 고르기이다. $\sigma \in \operatorname{Sing}_p(X)$의 들어올림이 $\tilde\sigma$이면 $\tilde g \circ \tilde\sigma$와 $\tilde g \circ \tau \circ \tilde\sigma = \tau' \circ \tilde g \circ \tilde\sigma$는 $g \circ \sigma$의 두 들어올림이다. $p = 1$일 때 이것으로 $c_{\lambda'}(g \circ \sigma) = c_{\lambda' \circ \tilde g}(\sigma)$, 곧 $g^\sharp c_{\lambda'} = c_{\lambda' \circ \tilde g}$를 얻고, (3)에 의해 $g^*w_{q'} = w_q$이다. $f \in C^p(Y')$이면
$$
\begin{aligned}
&(q_!\tilde g^\sharp f)(\sigma) \\
&\quad = f(\tilde g \circ \tilde\sigma) + f(\tau' \circ \tilde g \circ \tilde\sigma) \\
&\quad = (q'_!f)(g \circ \sigma)
\end{aligned}
$$
이므로 코사슬에서 이미 $q_! \circ \tilde g^\sharp = g^\sharp \circ q'_!$이다.

**(6).** $q \circ \tilde g = g$인 연속함수 $\tilde g : Z \to Y$가 있으면 (3)의 (i)에 의해 $g^*w_q = \tilde g^*q^*w_q = 0$이다. 거꾸로 $g^*w_q = 0$이라 하자. $z_0 \in Z$를 잡고 $q(y_0) = g(z_0)$인 $y_0 \in Y$를 잡는다. $z_0$에서의 $Z$의 닫힌 연속 경로 $\gamma$마다
$$
\langle w_q, [g \circ \gamma] \rangle = \langle g^*w_q, [\gamma] \rangle = 0
$$
이므로 (3)의 (ii)에 의해 $y_0$에서 시작하는 $g \circ \gamma$의 들어올림 $\tilde\gamma$는 닫힌 경로이고, [[fundamental-group|기본군]]의 원소로서 $[g \circ \gamma] = q_*([\tilde\gamma])$이다([[induced-homomorphism|유도 준동형]]). 곧 $g_*(\pi_1(Z, z_0)) \subseteq q_*(\pi_1(Y, y_0))$이고, 들어올림 판정법의 (1)에 의해 들어올림이 있다.

**(7).** $n \ge 1$이면 작용으로 얻는 피복의 예의 (3)에 의해 $q_n$은 피복 사상이고 섬유는 $\{x, -x\}$이며 $x \ne -x$이다. $n = 0$이면 $\mathbb{S}^0$은 이산공간이고([[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (1)) $q_0$은 점이 둘인 이산공간에서 한 점 공간으로 가는 함수이므로 피복 사상이다(피복 사상의 (4)). $x \in \mathbb{S}^n$은 영벡터가 아니므로 $0$이 아닌 첫 좌표가 있고, $-x$의 그 좌표는 부호가 반대이다. 따라서 $\lambda_n(-x) = \lambda_n(x) + 1$이다. 한 점 공간의 $1$차 코호몰로지는 영가군이므로 $w_0 = 0$이고, $n \ge 1$이면 $\mathbb{S}^n$은 경로연결이므로([[sphere-is-simply-connected|구면의 단일연결성]]의 (1)) (3)의 (iii)에 의해 $w_n \ne 0$이다.
:::

## 예시와 반례

:::example[원의 이중 덮개]
$q(z) = z^2$인 $q : \mathbb{T} \to \mathbb{T}$와 $\tau(z) = -z$는 이중 덮개입니다. 편각을 $[0, 2\pi)$에서 잡았을 때 $\pi$보다 작으면 $\lambda(z) = 1$, 아니면 $0$으로 둡니다. 한 바퀴 도는 경로 $\gamma(t) = e^{2\pi i t}$를 $1$에서 들어올리면 $e^{\pi i t}$이고 끝점은 $-1$이므로 $\langle w_q, [\gamma] \rangle = 1$입니다. 두 바퀴 도는 경로에서는 $0$입니다. $p = 0$인 자리의 완전열은 네 가군이 모두 $\mathbb{Z}_2$이고, $q^* : H^0 \to H^0$은 동형, $q_! : H^0 \to H^0$은 $0$, $w_q \smile$은 $H^0$에서 $H^1$로의 동형입니다.
:::

:::example[갈라지는 이중 덮개]
$Y = X \times \{0, 1\}$에 둘째 좌표의 이산위상을 주고 $q$는 사영, $\tau$는 둘째 좌표를 맞바꾸는 함수라 합시다. $\lambda(x, i) = i$는 경로 성분마다 일정하므로 $w_q = 0$입니다. 이때 $H^p(Y)$는 $H^p(X)$ 둘의 직합이고, $q^*a = (a, a)$, $q_!(a, b) = a + b$이며 긴 완전열은 짧은 완전열들로 끊어집니다.
:::

:::counterexample[정수 계수의 합]
두 들어올림에서의 값을 더하는 식은 $\mathbb{Z}$ 계수에서도 준동형을 주지만, $q_!q^\sharp g = 2g$이므로 $X \ne \emptyset$이면 (2)의 열은 가운데에서 완전하지 않습니다.
:::

:::counterexample[움직이지 않는 점이 있을 때]
$Y = [-1, 1]$, $\tau(y) = -y$, $X = [0, 1]$, $q(y) = |y|$이면 $q$의 섬유는 $\{y, -y\}$이지만 $\tau(0) = 0$입니다. $0$ 위의 섬유는 점이 하나이고 $\lambda(0) = \lambda(0) + 1$인 값이 없으므로 판 고르기가 없습니다. $X$의 단체의 들어올림도 둘이 아닐 수 있습니다. $0$에 머무는 단체의 들어올림은 하나뿐입니다.
:::

## 확인 질문

:::check[연속인 판 고르기]
판 고르기 $\lambda$를 연속함수로 잡을 수 있으면 $w_q$는 무엇입니까? 여기서 $\mathbb{Z}_2$에는 이산위상을 줍니다.

---

$0$입니다. 이산공간으로 가는 연속함수는 경로 위에서 일정하므로 $\lambda$는 경로 성분마다 일정하고, (3)의 (iii)에 의해 $w_q = 0$입니다.
:::

:::check[구면 위의 사상]
$m \ge 2$일 때 연속함수 $\mathbb{S}^m \to X$는 이중 덮개 $Y$로 늘 들어올려집니까?

---

그렇습니다. $H^1(\mathbb{S}^m)$이 영가군이므로 $g^*w_q = 0$이고 (6)을 쓸 수 있습니다. $m = 1$이면 $q(z) = z^2$일 때의 항등함수처럼 들어올려지지 않는 것이 있습니다.
:::
