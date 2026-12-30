---
title: 축약의 순서와 정규형의 예
title_en: Reduction Order and Normal Forms
aliases: [람다 항의 축약 순서, 축약 순서에 따른 걸음의 수, order of beta reduction, reduction strategies and number of steps]
kind: proposition
field: logic-foundations
msc: ["03B40"]
level: undergrad
summary: 줄이는 순서를 바꾸면 끝나는지와 걸음의 수가 달라지는 람다 항들을 계산한다. 가장 왼쪽 축약은 정규형에 반드시 닿지만 걸음이 가장 적은 순서는 아니다. 머리 축약이 끝없이 이어지며 길어지는 항과, 머리 축약은 멈추지만 정규형이 없는 항도 본다.
requires: [leftmost-reduction-theorem, standardization-theorem, head-reduction-of-lambda-terms, beta-normal-form, beta-reduction, confluence-of-a-relation, renaming-and-simultaneous-substitution, named-abstraction, lambda-term, recursion-theorem, mathematical-induction]
proof: full
sources:
  - ref: selinger-lambda-calculus
    loc: "2.4절 Introduction to β-reduction, p.17–18; 7.1절 Definitions, p.71–72"
    checked: original
    note: "출처 p.17 은 인수를 버리는 함수 (λx.y)((λz.zz)(λw.w)) 로 걸음의 수가 순서에 따라 다름을 보인다. (3)이 같은 발상이다. (5)의 항은 출처 p.18 의 예에서 첫 걸음을 간 항과 같다. (1)은 출처 p.72 의 둘째 예 (λx.y)Ω 와 같은 발상이다."
  - ref: open-logic-project-text
    loc: "β-reduction 절, 예의 목록의 둘째 예, content/lambda-calculus/syntax/beta.tex:61–66"
    checked: original
    note: "출처의 예 (λx.xxy)(λx.xxy) 는 (5)와 같이 줄일수록 길어지는 항이다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 작은 항 전수 계산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
[[lambda-term|람다 항]]과 변수 $v_n$은 람다 항 항목의 것이고, $\mathsf{I}$, $\mathsf{K}$는 [[named-abstraction|이름 있는 추상화]]의 것, $\to_\beta^n$, $=_\beta$, $\boldsymbol{\Omega}$는 [[beta-reduction|베타 축약]]의 것, 베타 정규형은 [[beta-normal-form|베타 정규형]]의 것, $\to_{\mathrm h}^n$은 [[head-reduction-of-lambda-terms|머리 축약]]의 것, $\to_\ell^n$은 [[leftmost-reduction-theorem|가장 왼쪽 축약]]의 것이다. $m$, $n$은 수이다. $\mathsf{D} = \lambda(v_0v_0)$, $\mathsf{W} = \lambda(v_0v_0v_0)$으로 둔다. $\boldsymbol{\Omega} = \mathsf{D}\mathsf{D}$이다.

항 $E_n$과 수 $p_n$을 [[recursion-theorem|재귀적으로]]
$$
\begin{gathered}
E_0 = \mathsf{I}\mathsf{I}, \quad E_{n+1} = \mathsf{D}E_n, \\
p_0 = 1, \quad p_{n+1} = 2p_n + 2
\end{gathered}
$$
로 정한다. 다음이 성립한다.

1. (끝나는 순서와 끝나지 않는 순서) $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\ell^2 \mathsf{I}$이고 $\mathsf{I}$는 베타 정규형이다. 그러나 모든 $n$에서 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^n \mathsf{K}\mathsf{I}\boldsymbol{\Omega}$이다.
2. (가장 왼쪽 축약이 더 긴 경우) $E_n \to_\ell^m \mathsf{I}$인 것은 정확히 $m = p_n$일 때이다. 한편 $E_n \to_\beta^{2n+1} \mathsf{I}$이다. $n \ge 1$이면 $p_n > 2n + 1$이다.
3. (가장 왼쪽 축약이 더 짧은 경우) 모든 $n$에서 $\mathsf{K}\mathsf{I}E_n \to_\ell^2 \mathsf{I}$이다. 한편 인수를 먼저 줄이면 $\mathsf{K}\mathsf{I}E_n \to_\beta^{2n+1} \mathsf{K}\mathsf{I}\mathsf{I} \to_\beta^2 \mathsf{I}$로 $2n + 3$걸음이다.
4. (머리 축약은 멈추지만 정규형이 없는 항) $\lambda\boldsymbol{\Omega}$와 $v_0\boldsymbol{\Omega}$에서 나가는 $\to_{\mathrm h}$의 걸음은 없고, 두 항은 베타 정규형을 갖지 않는다.
5. (끝없이 길어지는 항) $\mathsf{W}$를 $n + 2$개 늘어놓아 왼쪽부터 적용한 항을 $\mathsf{W}^{(n+2)}$로 쓰면, 곧 $\mathsf{W}^{(2)} = \mathsf{W}\mathsf{W}$이고 $\mathsf{W}^{(n+3)} = \mathsf{W}^{(n+2)}\mathsf{W}$이면, 모든 $n$에서 $\mathsf{W}\mathsf{W} \to_{\mathrm h}^n \mathsf{W}^{(n+2)}$이다. $\mathsf{W}\mathsf{W}$는 베타 정규형을 갖지 않고 어떤 추상화와도 베타 동치가 아니다.
:::

:::english
Lambda terms and variables $v_n$ are as in "lambda term"; $\mathsf{I}$, $\mathsf{K}$ are as in "named abstraction"; $\to_\beta^n$, $=_\beta$, $\boldsymbol{\Omega}$ are as in "beta reduction"; beta normal forms are as in "beta normal form"; $\to_{\mathrm h}^n$ is as in "head reduction"; $\to_\ell^n$ is as in "leftmost reduction theorem". $m$, $n$ are numbers. Put $\mathsf{D} = \lambda(v_0v_0)$ and $\mathsf{W} = \lambda(v_0v_0v_0)$. Then $\boldsymbol{\Omega} = \mathsf{D}\mathsf{D}$.

Define terms $E_n$ and numbers $p_n$ recursively by
$$
\begin{gathered}
E_0 = \mathsf{I}\mathsf{I}, \quad E_{n+1} = \mathsf{D}E_n, \\
p_0 = 1, \quad p_{n+1} = 2p_n + 2.
\end{gathered}
$$
The following hold.

1. (An order that ends and one that does not) $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\ell^2 \mathsf{I}$, and $\mathsf{I}$ is a beta normal form. But $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\beta^n \mathsf{K}\mathsf{I}\boldsymbol{\Omega}$ for every $n$.
2. (Leftmost reduction can be longer) $E_n \to_\ell^m \mathsf{I}$ exactly when $m = p_n$. On the other hand $E_n \to_\beta^{2n+1} \mathsf{I}$. If $n \ge 1$, then $p_n > 2n + 1$.
3. (Leftmost reduction can be shorter) $\mathsf{K}\mathsf{I}E_n \to_\ell^2 \mathsf{I}$ for every $n$. On the other hand, reducing the argument first gives $\mathsf{K}\mathsf{I}E_n \to_\beta^{2n+1} \mathsf{K}\mathsf{I}\mathsf{I} \to_\beta^2 \mathsf{I}$, which takes $2n + 3$ steps.
4. (Head reduction stops but there is no normal form) No step of $\to_{\mathrm h}$ leaves $\lambda\boldsymbol{\Omega}$ or $v_0\boldsymbol{\Omega}$, and neither term has a beta normal form.
5. (A term that grows forever) Write $\mathsf{W}^{(n+2)}$ for $n + 2$ copies of $\mathsf{W}$ applied from the left, that is, $\mathsf{W}^{(2)} = \mathsf{W}\mathsf{W}$ and $\mathsf{W}^{(n+3)} = \mathsf{W}^{(n+2)}\mathsf{W}$. Then $\mathsf{W}\mathsf{W} \to_{\mathrm h}^n \mathsf{W}^{(n+2)}$ for every $n$. $\mathsf{W}\mathsf{W}$ has no beta normal form and is not beta equivalent to any abstraction.
:::

## 직관

같은 항을 줄이는 두 사람이 있다고 합시다. 한 사람은 바깥부터 줄이고, 다른 사람은 인수부터 줄입니다. 둘 다 정규형에 닿으면 처치–로서 정리에 의해 같은 정규형입니다. 그러나 닿는지, 몇 걸음에 닿는지는 다를 수 있습니다.

갈림은 바깥의 함수가 인수를 몇 번 쓰느냐에서 생깁니다. $\mathsf{K}\mathsf{I}$는 인수를 버립니다. 버릴 인수를 먼저 줄이는 것은 헛일이고, 그 인수가 $\boldsymbol{\Omega}$이면 헛일이 끝나지도 않습니다. 이것이 (1)과 (3)입니다. $\mathsf{D}$는 인수를 두 번 씁니다. 줄이지 않고 넘기면 같은 계산을 두 번 하게 되고, $\mathsf{D}$가 겹칠 때마다 일이 두 배쯤으로 늘어납니다. 이것이 (2)입니다. $p_n + 2$는 $n$이 $1$ 늘 때마다 정확히 두 배가 됩니다.

그래서 두 사람 가운데 누구도 모든 항에서 다른 사람보다 빠르지는 않습니다. 가장 왼쪽 축약은 정규형이 있으면 반드시 닿는다는 보장을 주고, 그 값으로 걸음이 많아질 수 있습니다.

(4)와 (5)는 정규형이 없는 두 가지 모습입니다. $\lambda\boldsymbol{\Omega}$와 $v_0\boldsymbol{\Omega}$는 바깥 모양이 정해진 뒤 안에서 제자리를 돌고, $\mathsf{W}\mathsf{W}$는 바깥 모양조차 정해지지 않은 채 길어집니다. $\mathsf{W}\mathsf{W}$에서는 항이 되풀이되지 않으므로 같은 항이 다시 나오는지 살피는 것만으로는 끝나지 않음을 알 수 없습니다.

## 증명

:::idea
걸음을 직접 세면 됩니다. 정규형이 없다는 것은 머리 축약의 열이 얼마든지 길다는 것에서, 또는 성분이 정규형을 갖지 않는다는 것에서 나옵니다.
:::

:::hint
$\mathsf{D}E_n \to_{\mathrm h} E_nE_n$입니다. 왼쪽의 $E_n$이 $\mathsf{I}$가 될 때까지 오른쪽의 $E_n$은 그대로 있습니다.
:::

:::hint
인수부터 줄일 때는 $\mathsf{D}E_n$ 안의 $E_n$을 먼저 $\mathsf{I}$로 만들고 $\mathsf{D}\mathsf{I} \to_\beta \mathsf{I}\mathsf{I} \to_\beta \mathsf{I}$를 덧붙입니다.
:::

:::proof
머리 축약의 진술을 "머리의 (3)", 베타 정규형 항목의 진술을 "정규형의 (6)", 가장 왼쪽 축약 정리의 진술을 "왼쪽의 (2)"처럼 인용한다. 머리의 (1)과 [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 (3)에 의해 모든 항 $M$에서
$$
\begin{gathered}
\mathsf{D}M \to_{\mathrm h} (v_0v_0)[M] = MM, \\
\mathsf{W}M \to_{\mathrm h} (v_0v_0v_0)[M] = MMM
\end{gathered}
$$
이다. 왼쪽의 (2)에 의해 $\to_{\mathrm h}$의 걸음은 $\to_\ell$의 걸음이고, $\to_\ell$의 걸음은 $\to_\beta$의 걸음이다.

**(1)** 머리의 (6)에 의해 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_{\mathrm h}^2 \mathsf{I}$이므로 $\mathsf{K}\mathsf{I}\boldsymbol{\Omega} \to_\ell^2 \mathsf{I}$이다. 나머지는 정규형의 (6)이다.

**(2)** $E_n \to_{\mathrm h}^{p_n} \mathsf{I}$를 $n$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $n = 0$이면 $\mathsf{I}\mathsf{I} \to_{\mathrm h} \mathsf{I}$이다. $n$에서 성립하면 머리의 (3)과 (6)에 의해
$$
\begin{aligned}
E_{n+1} = \mathsf{D}E_n &\to_{\mathrm h} E_nE_n \\
&\to_{\mathrm h}^{p_n} \mathsf{I}E_n \\
&\to_{\mathrm h} E_n \to_{\mathrm h}^{p_n} \mathsf{I}
\end{aligned}
$$
이고 걸음의 수는 $1 + p_n + 1 + p_n = p_{n+1}$이다. 따라서 $E_n \to_\ell^{p_n} \mathsf{I}$이고, $\mathsf{I}$는 베타 정규형이므로 왼쪽의 (4)에 의해 $E_n \to_\ell^m \mathsf{I}$인 $m$은 $p_n$뿐이다.

$E_n \to_\beta^{2n+1} \mathsf{I}$도 귀납법으로 보인다. $n = 0$이면 한 걸음이다. $n$에서 성립하면 베타 축약은 적용에 맞으므로 $\mathsf{D}E_n \to_\beta^{2n+1} \mathsf{D}\mathsf{I} \to_\beta \mathsf{I}\mathsf{I} \to_\beta \mathsf{I}$이고, 걸음의 수는 $2n + 3 = 2(n + 1) + 1$이다. 앞부분에는 [[confluence-of-a-relation|합류하는 관계]]의 (5)를 $M$을 $\mathsf{D}M$으로 보내는 함수에 쓴다.

$n \ge 1$이면 $p_n > 2n + 1$이라는 것은 $n = 1$에서 $4 > 3$이고, $p_n > 2n + 1$이면 $p_{n+1} = 2p_n + 2 > 4n + 4 > 2n + 3$이라는 데서 나온다.

**(3)** 첫째는 머리의 (6)에 의해 $\mathsf{K}\mathsf{I}E_n \to_{\mathrm h}^2 \mathsf{I}$이기 때문이다. 둘째는 (2)의 $E_n \to_\beta^{2n+1} \mathsf{I}$와 베타 축약이 적용의 오른쪽에 맞는다는 것, 그리고 [[beta-reduction|베타 축약]]의 (10)에서 나온다.

**(4)** $\lambda\boldsymbol{\Omega}$는 추상화이고 $v_0\boldsymbol{\Omega}$는 원자 항이 머리이므로 머리의 (2)에 의해 나가는 걸음이 없다. 정규형의 (5)에 의해 $\boldsymbol{\Omega}$는 베타 정규형을 갖지 않으므로 정규형의 (4)에 의해 두 항도 갖지 않는다.

**(5)** $n$에 대한 귀납법을 쓴다. $n = 0$이면 걸음이 $0$개이다. $\mathsf{W}^{(n+2)}$는 $\mathsf{W}\mathsf{W}$에 $\mathsf{W}$를 $n$개 덧붙인 항이고 $\mathsf{W}\mathsf{W} \to_{\mathrm h} \mathsf{W}\mathsf{W}\mathsf{W}$이므로, 머리의 (3)에 의해 $\mathsf{W}^{(n+2)} \to_{\mathrm h} \mathsf{W}^{(n+3)}$이다. 따라서 $\mathsf{W}\mathsf{W} \to_{\mathrm h}^{n+1} \mathsf{W}^{(n+3)}$이다. 모든 $n$에서 길이 $n$인 머리 축약의 열이 있으므로 [[standardization-theorem|표준화 정리]]의 (4)에서 나머지가 나온다.
:::

## 예시와 반례

:::example[걸음의 수를 나란히 적기]
$n = 0, 1, 2, 3$에서 $E_n$을 $\mathsf{I}$로 보내는 가장 왼쪽 축약은 $1, 4, 10, 22$걸음이고, 인수부터 줄이면 $1, 3, 5, 7$걸음입니다. $n = 1$일 때의 가장 왼쪽 축약은
$$
\begin{aligned}
\mathsf{D}(\mathsf{I}\mathsf{I}) &\to_\ell \mathsf{I}\mathsf{I}(\mathsf{I}\mathsf{I}) \to_\ell \mathsf{I}(\mathsf{I}\mathsf{I}) \\
&\to_\ell \mathsf{I}\mathsf{I} \to_\ell \mathsf{I}
\end{aligned}
$$
입니다.
:::

:::counterexample[버리는 인수가 정규형을 갖지 않는 항]
$\mathsf{K}\mathsf{I}(\mathsf{W}\mathsf{W})$의 인수 $\mathsf{W}\mathsf{W}$는 (5)에 의해 베타 정규형을 갖지 않습니다. 그래도 $\mathsf{K}\mathsf{I}(\mathsf{W}\mathsf{W}) \to_\ell^2 \mathsf{I}$이므로 항 전체는 베타 정규형을 갖습니다. 인수부터 줄이면 인수가 끝없이 길어집니다.
:::

## 확인 질문

:::check[$v_0E_1$을 가장 왼쪽 축약으로 줄이면 몇 걸음에 정규형에 닿는가?]
네 걸음입니다. $v_0$은 추상화가 아닌 베타 정규형이므로 $v_0E_1$에서 나가는 가장 왼쪽 걸음은 $E_1$에서 나가는 가장 왼쪽 걸음과 같고, $E_1 \to_\ell^4 \mathsf{I}$이므로 $v_0E_1 \to_\ell^4 v_0\mathsf{I}$입니다. $v_0\mathsf{I}$는 베타 정규형입니다.
:::

:::check[$\mathsf{D}\boldsymbol{\Omega}$는 베타 정규형을 갖는가?]
갖지 않습니다. $\mathsf{D}\boldsymbol{\Omega} \to_{\mathrm h} \boldsymbol{\Omega}\boldsymbol{\Omega}$이고, $\boldsymbol{\Omega} \to_{\mathrm h} \boldsymbol{\Omega}$이므로 $\boldsymbol{\Omega}\boldsymbol{\Omega}$는 머리 축약 한 걸음에 자기 자신으로 갑니다. 모든 $n$에서 길이 $n$인 머리 축약의 열이 있으므로 표준화 정리의 (4)를 쓰면 됩니다.
:::
