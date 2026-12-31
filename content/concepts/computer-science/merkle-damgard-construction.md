---
title: 머클–담고르 구성
title_en: The Merkle–Damgård Construction
aliases: [머클-담고르 구성, 머클–담고르 변환, 길이 블록, Merkle-Damgard construction, Merkle–Damgård transform, length padding]
kind: theorem
field: computer-science
msc: ["94A60"]
level: undergrad
summary: 정해진 길이의 단어만 줄이는 해시족을 되풀이하고 끝에 블록의 개수를 한 번 더 넣어 긴 메시지의 해시값을 정한다. 이 함수의 충돌에서 처음 해시족의 충돌이 계산으로 나오는 것을 증명하고, 충돌 저항의 크기와 오차가 얼마나 달라지는지 센다. 끝에 블록의 개수를 넣지 않으면 충돌 저항이 깨지는 예를 만든다.
requires: [collision-resistant-hash-function, one-way-function, adversary-with-queries, properties-of-probability]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "8.2.2절, p. 47; Theorem 32 와 그 증명, p. 47–48"
    checked: original
    note: "길이를 마지막 블록으로 넣는 구성과(출처는 블록의 개수가 아니라 글자의 개수를 넣는다), 길이가 다른 경우와 같은 경우로 나누는 증명이 같다. 길이가 같은 경우에 출처는 중간값이 다른 가장 큰 번호를, 이 항목은 h 의 입력이 다른 가장 큰 번호를 잡는다. 이 항목은 충돌을 찾는 회로의 게이트를 센다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_07_hash_functions.md:271–289 (#merkledamgardcrhthm)"
    checked: original
    note: "끝에 블록의 개수를 넣지 않은 구성을 적고, 블록의 개수가 같은 두 메시지의 충돌에서 h 의 충돌을 얻는 정리를 증명한다. '블록의 개수가 모두 같은 메시지만 쓰면 마지막 블록 $\\langle L \\rangle$이 없어도 되나요?'가 이 경우이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
열쇠, $h_k$, 충돌, $(s, \varepsilon)$-충돌 저항은 [[collision-resistant-hash-function|충돌 저항 해시족]], 질문 없는 공격자는 [[one-way-function|일방향 함수]], 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $\kappa, n, b \ge 1$과 $s \ge 0$은 정수, $\varepsilon \ge 0$은 실수이고
$$
h : \{0, 1\}^\kappa \times \{0, 1\}^{n+b} \to \{0, 1\}^n
$$
은 함수이다. $0 \le L < 2^b$인 정수 $L$을 이진법으로 적고 앞을 $0$으로 채운 길이 $b$인 단어를 $\langle L \rangle$로 쓴다.

**구성.** 길이 $b$인 단어를 **블록**이라 한다. $1 \le L < 2^b$이고 $M = m_1 m_2 \cdots m_L$이 블록 $L$개를 이은 단어라 하자. $z_0 = 0^n$으로 두고
$$
\begin{aligned}
z_i &= h_k(z_{i-1}m_i) \quad (1 \le i \le L), \\
H_k(M) &= h_k(z_L \langle L \rangle)
\end{aligned}
$$
로 정한다. $H_k$는 블록의 개수가 $1$ 이상 $2^b$ 미만인 모든 메시지에서 정해지고 값은 $\{0, 1\}^n$에 있다. $H_k(M)$을 구할 때 $h_k$에 넣는 단어를 차례로
$$
\begin{aligned}
u_i &= z_{i-1}m_i \quad (1 \le i \le L), \\
u_{L+1} &= z_L\langle L \rangle
\end{aligned}
$$
로 쓴다.

다음이 성립한다.

1. (충돌 옮기기) $M$과 $M'$이 서로 다른 메시지이고 $H_k(M) = H_k(M')$이라 하자. 블록의 개수를 $L$, $L'$, $h_k$에 넣는 단어를 $u_i$, $u_i'$이라 하자.
   - (i) $L \ne L'$이면 $(u_{L+1}, u'_{L'+1})$이 $h_k$의 충돌이다.
   - (ii) $L = L'$이면 $u_i \ne u_i'$인 $i$가 있고, 그 가운데 가장 큰 $i$에서 $(u_i, u_i')$이 $h_k$의 충돌이다.
2. (충돌 저항) $h$를 계산하는 크기 $r$인 회로가 있고, $1 \le \ell < 2^b$이며, $h$가 $(s + 2(\ell + 1)(r + 6(n + b)),\ \varepsilon)$-충돌 저항이라 하자. $K$는 $\{0, 1\}^\kappa$ 위의 균등 분포를 따른다.
   - (i) $1 \le L, L' \le \ell$이면, $K$를 받아 블록이 $L$개인 메시지와 $L'$개인 메시지를 하나씩 내는 크기 $s$ 이하의 모든 질문 없는 공격자가 서로 다르고 $H_K$의 값이 같은 두 메시지를 낼 확률은 $\varepsilon$ 이하이다. 특히 $1 \le L \le \ell$이고 $Lb > n$이면, $H$를 블록이 $L$개인 메시지에 제한한 함수 $\{0, 1\}^\kappa \times \{0, 1\}^{Lb} \to \{0, 1\}^n$은 $(s, \varepsilon)$-충돌 저항이다.
   - (ii) $K$를 받아 $\langle L \rangle$, $\langle L' \rangle$과 길이 $\ell b$인 단어 $W$, $W'$을 내는 크기 $s$ 이하의 모든 질문 없는 공격자에서, $1 \le L, L' \le \ell$이고 $W$의 처음 $L$블록과 $W'$의 처음 $L'$블록이 서로 다르고 $H_K$의 값이 같은 메시지일 확률은 $\ell^2\varepsilon$ 이하이다.
3. (블록의 개수를 넣지 않으면) $g : \{0, 1\}^\kappa \times \{0, 1\}^{n+1+b} \to \{0, 1\}^n$이 $(s, \varepsilon)$-충돌 저항이라 하자. $h' : \{0, 1\}^\kappa \times \{0, 1\}^{n+1+b} \to \{0, 1\}^{n+1}$을
   $$
   \begin{aligned}
   h'_k(0^{n+1+b}) &= 0^{n+1}, \\
   h'_k(u) &= 1g_k(u) \\
   &\qquad (u \ne 0^{n+1+b})
   \end{aligned}
   $$
   로 정하면 $h'$도 $(s, \varepsilon)$-충돌 저항이다. 그러나 $z_0 = 0^{n+1}$, $z_i = h'_k(z_{i-1}m_i)$로 두고 $H_k^{\circ}(m_1 \cdots m_L) = z_L$로 정하면, 모든 $k$와 모든 메시지 $M$에서
   $$
   H_k^{\circ}(0^b M) = H_k^{\circ}(M)
   $$
   이다. 따라서 크기 $0$인 공격자가 확률 $1$로 $H^{\circ}$의 값이 같은 서로 다른 두 메시지를 낸다.
:::

:::english
Keys, $h_k$, collisions and $(s, \varepsilon)$-collision resistance are as in "collision-resistant hash families", adversaries without queries as in "one-way functions", size as in "adversaries and responders". Here $\kappa, n, b \ge 1$ and $s \ge 0$ are integers, $\varepsilon \ge 0$ is a real number, and
$$
h : \{0, 1\}^\kappa \times \{0, 1\}^{n+b} \to \{0, 1\}^n
$$
is a function. For an integer $L$ with $0 \le L < 2^b$ write $\langle L \rangle$ for the word of length $b$ that is the binary expansion of $L$ padded with $0$'s in front.

**The construction.** A word of length $b$ is called a **block**. Let $1 \le L < 2^b$ and let $M = m_1 m_2 \cdots m_L$ be the concatenation of $L$ blocks. Put $z_0 = 0^n$ and
$$
\begin{aligned}
z_i &= h_k(z_{i-1}m_i) \quad (1 \le i \le L), \\
H_k(M) &= h_k(z_L \langle L \rangle).
\end{aligned}
$$
Then $H_k$ is defined on all messages whose number of blocks is at least $1$ and less than $2^b$, with values in $\{0, 1\}^n$. The words fed to $h_k$ while computing $H_k(M)$ are written, in order,
$$
\begin{aligned}
u_i &= z_{i-1}m_i \quad (1 \le i \le L), \\
u_{L+1} &= z_L\langle L \rangle.
\end{aligned}
$$

The following hold.

1. (Transferring collisions) Let $M$ and $M'$ be different messages with $H_k(M) = H_k(M')$. Let $L$, $L'$ be their numbers of blocks and $u_i$, $u_i'$ the words fed to $h_k$.
   - (i) If $L \ne L'$, then $(u_{L+1}, u'_{L'+1})$ is a collision of $h_k$.
   - (ii) If $L = L'$, then there is $i$ with $u_i \ne u_i'$, and for the largest such $i$ the pair $(u_i, u_i')$ is a collision of $h_k$.
2. (Collision resistance) Suppose there is a circuit of size $r$ computing $h$, let $1 \le \ell < 2^b$, and let $h$ be $(s + 2(\ell + 1)(r + 6(n + b)),\ \varepsilon)$-collision-resistant. Let $K$ be uniformly distributed on $\{0, 1\}^\kappa$.
   - (i) If $1 \le L, L' \le \ell$, then every adversary without queries of size at most $s$ that receives $K$ and outputs one message of $L$ blocks and one of $L'$ blocks outputs two different messages with the same value of $H_K$ with probability at most $\varepsilon$. In particular, if $1 \le L \le \ell$ and $Lb > n$, then the restriction $\{0, 1\}^\kappa \times \{0, 1\}^{Lb} \to \{0, 1\}^n$ of $H$ to messages of $L$ blocks is $(s, \varepsilon)$-collision-resistant.
   - (ii) For every adversary without queries of size at most $s$ that receives $K$ and outputs $\langle L \rangle$, $\langle L' \rangle$ and words $W$, $W'$ of length $\ell b$, the probability that $1 \le L, L' \le \ell$ and that the first $L$ blocks of $W$ and the first $L'$ blocks of $W'$ are different messages with the same value of $H_K$ is at most $\ell^2\varepsilon$.
3. (Without the number of blocks) Let $g : \{0, 1\}^\kappa \times \{0, 1\}^{n+1+b} \to \{0, 1\}^n$ be $(s, \varepsilon)$-collision-resistant. Define $h' : \{0, 1\}^\kappa \times \{0, 1\}^{n+1+b} \to \{0, 1\}^{n+1}$ by
   $$
   \begin{aligned}
   h'_k(0^{n+1+b}) &= 0^{n+1}, \\
   h'_k(u) &= 1g_k(u) \\
   &\qquad (u \ne 0^{n+1+b}).
   \end{aligned}
   $$
   Then $h'$ is also $(s, \varepsilon)$-collision-resistant. But if we put $z_0 = 0^{n+1}$, $z_i = h'_k(z_{i-1}m_i)$ and $H_k^{\circ}(m_1 \cdots m_L) = z_L$, then
   $$
   H_k^{\circ}(0^b M) = H_k^{\circ}(M)
   $$
   for all $k$ and all messages $M$. Hence an adversary of size $0$ outputs, with probability $1$, two different messages with the same value of $H^{\circ}$.
:::

## 직관

정해진 길이만 줄일 줄 아는 기계가 있습니다. 긴 파일을 줄이려면 파일을 블록으로 자르고, 지금까지 얻은 값과 다음 블록을 함께 기계에 넣는 일을 되풀이하면 됩니다. 눈덩이를 굴리듯 앞의 값이 뒤의 값에 계속 섞입니다.

긴 메시지 두 개의 값이 같다고 합시다. 끝에서부터 거슬러 올라가 봅니다. 마지막에 기계에 넣은 것이 서로 다르면 그 자리에서 기계의 충돌을 찾은 것입니다. 같으면 그 안에 든 앞의 값도 같으므로 한 걸음 앞으로 갑니다. 메시지가 다르므로 언젠가는 넣은 것이 다른 자리를 만나고, 거기가 기계의 충돌입니다.

이 거슬러 올라가기가 막히는 곳이 하나 있습니다. 두 메시지의 블록의 개수가 다르면 한쪽이 먼저 처음에 닿습니다. 마지막에 블록의 개수를 한 번 더 넣는 것은 이 때문입니다. 개수가 다르면 마지막에 넣은 것이 벌써 다르므로 거슬러 올라갈 필요가 없습니다.

(3)은 이 마지막 블록이 장식이 아님을 보여 줍니다. 처음 값 $z_0$에 특별한 블록을 넣으면 다시 $z_0$이 나오는 기계를 일부러 만들면, 메시지 앞에 그 블록을 붙여도 값이 변하지 않습니다. 기계 자체에는 여전히 충돌을 찾기 어려운데도 그렇습니다.

## 증명

:::idea
두 계산에서 $h_k$에 넣은 단어를 나란히 놓고, 마지막으로 다른 자리를 찾는다. 그 자리의 두 값은 다음 자리의 입력에 들어가 있고 다음 자리부터는 같으므로 두 값이 같다.
:::

:::hint
$i \le L$이고 $u_{i+1} = u_{i+1}'$이면 $z_i$와 $z_i'$은 어떤 관계인가?
:::

:::proof
공격자와 응답자의 번호는 "AD"를 붙여 인용한다.

**(1)** $L \ne L'$이면 $\langle L \rangle \ne \langle L' \rangle$이므로 $u_{L+1} \ne u'_{L'+1}$이고, 두 단어의 $h_k$의 값은 $H_k(M) = H_k(M')$으로 같다.

$L = L'$이라 하자. $M \ne M'$이므로 $m_i \ne m_i'$인 $i$가 있고 그 $i$에서 $u_i \ne u_i'$이다. $u_i \ne u_i'$인 가장 큰 $i$를 잡자. $i = L + 1$이면 $h_k(u_i) = H_k(M) = H_k(M') = h_k(u_i')$이다. $i \le L$이면 $u_{i+1} = u_{i+1}'$이고 그 처음 $n$글자가 $z_i$와 $z_i'$이므로 $h_k(u_i) = z_i = z_i' = h_k(u_i')$이다.

**(2)의 (i)** $\mathcal{A}$를 (i)의 공격자라 하자. $K$를 받아 $\mathcal{A}$의 두 메시지에서 $h_K$에 넣는 단어와 그 값을 모두 계산하면 $h$를 $(L + 1) + (L' + 1) \le 2(\ell + 1)$번 쓴다. $0^n$, $\langle L \rangle$, $\langle L' \rangle$은 조언이다.

$L \ne L'$이면 $(u_{L+1}, u'_{L'+1})$을 낸다. $L = L'$이면 $i = 1, \dots, L + 1$에서 차례로 $u_i \ne u_i'$인지 보고, 그러면 들고 있던 답을 $(u_i, u_i')$으로 바꾼다. 처음의 답은 아무 정해진 단어이다. 끝에 남는 것은 $u_i \ne u_i'$인 가장 큰 $i$의 것이다. AD (4)에 의해 한 번에 견주기 $5(n + b)$개와 길이 $2(n + b)$인 두 단어에서 고르기 $6(n + b) + 1$개가 든다. $u_i = u_i'$이면 $1$인 글자로 고르고 두 단어의 자리를 바꾸어 넣으면 되므로 NOT 게이트는 필요하지 않다. $n + b \ge 1$이므로 이 수는 $12(n + b)$ 이하이고, $\ell + 1$번이면 $2(\ell + 1) \cdot 6(n + b)$개 이하이다.

그러므로 이 공격자의 크기는 $s + 2(\ell + 1)(r + 6(n + b))$ 이하이고, $\mathcal{A}$가 서로 다르고 $H_K$의 값이 같은 두 메시지를 낼 때마다 (1)에 의해 $h_K$의 충돌을 낸다. 그 확률은 $\varepsilon$ 이하이다. 둘째 문장은 $L = L'$인 경우이다. $Lb > n$은 충돌 저항의 정의에서 입력이 출력보다 길다는 조건이다.

**(2)의 (ii)** $1 \le L, L' \le \ell$인 쌍 $(L, L')$마다, 공격자의 출력에서 $W$의 처음 $L$블록과 $W'$의 처음 $L'$블록만 내는 공격자는 크기가 $s$ 이하이고 (i)의 꼴이다. 원래의 공격자가 성공하면서 이 길이를 적어 낼 확률은 $\varepsilon$ 이하이다. 쌍이 $\ell^2$개이므로 [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 성공할 확률은 $\ell^2\varepsilon$ 이하이다.

**(3)** $n + 1 + b > n + 1$이므로 $h'$에 대해 충돌 저항을 물을 수 있다. $h'_k(0^{n+1+b})$는 $0$으로, 다른 단어의 값은 $1$로 시작하므로 $h'_k$의 충돌 $(u, u')$에서 $u$와 $u'$은 모두 $0^{n+1+b}$이 아니고 $g_k(u) = g_k(u')$이다. 곧 $h'_k$의 충돌은 $g_k$의 충돌이다. 그러므로 크기 $s$ 이하의 공격자가 $h'_K$의 충돌을 낼 확률은 $\varepsilon$ 이하이다.

$0^bM$에서 첫 값은 $h'_k(0^{n+1}0^b) = 0^{n+1} = z_0$이므로 그 뒤의 계산은 $M$의 계산과 같다. $M = 0^b$으로 두고 $0^b$과 $0^{2b}$을 조언으로 그대로 내면 된다.
:::

## 예시와 반례

:::example[블록이 두 개인 메시지]
$L = 2$이면 $z_1 = h_k(0^n m_1)$, $z_2 = h_k(z_1 m_2)$, $H_k(M) = h_k(z_2\langle 2 \rangle)$입니다. $h$를 세 번 씁니다. $b = 4$이면 $\langle 2 \rangle = 0010$이고, 블록은 $15$개까지 넣을 수 있습니다. 실제로 쓰는 해시 함수는 $b$가 커서 이 한도가 문제 되지 않습니다.
:::

:::example[충돌이 나오는 자리]
$L = L' = 3$이고 두 메시지가 둘째 블록만 다르다고 합시다. $u_1 = u_1'$이고 $u_2 \ne u_2'$입니다. $z_2 = z_2'$이면 $u_3 = u_3'$, $u_4 = u_4'$이므로 충돌은 $(u_2, u_2')$입니다. $z_2 \ne z_2'$이지만 $z_3 = z_3'$이면 $u_3 \ne u_3'$, $u_4 = u_4'$이므로 충돌은 $(u_3, u_3')$입니다. 메시지가 다른 자리와 충돌의 자리가 같을 필요는 없습니다.
:::

:::counterexample[블록의 길이로 나누어떨어지지 않는 메시지에 0을 채우기]
메시지의 길이가 $b$의 배수가 아니면 뒤를 채워야 합니다. $b = 4$일 때 $101$과 $1010$을 모두 $0$으로 채우면 같은 블록 $1010$이 되어, 서로 다른 두 메시지의 해시값이 같습니다. 블록의 개수도 $1$로 같으므로 마지막 블록이 구별해 주지 않습니다. 메시지마다 다른 단어가 되도록 채워야 합니다. 예를 들어 $1$을 하나 붙이고 $0$으로 채우면 $1011$과 $10101000$이 되어 구별됩니다.
:::

## 확인 질문

:::check[블록의 개수가 모두 같은 메시지만 쓰면 마지막 블록 $\langle L \rangle$이 없어도 되나요?]
됩니다. $L = L'$일 때의 증명은 마지막 블록을 쓰지 않아도 그대로 통합니다. 값이 같은 두 메시지에서 $z_L = z_L'$이고, $u_i \ne u_i'$인 가장 큰 $i \le L$에서 충돌을 얻습니다. (3)의 두 메시지 $M$과 $0^bM$은 블록의 개수가 다릅니다.
:::

:::check[$b = 1$이면 메시지는 몇 블록까지 넣을 수 있나요?]
$1 \le L < 2^1$이므로 $L = 1$뿐입니다. 이 구성은 $b$가 $1$이어도 틀리지 않지만 쓸모가 거의 없습니다. $b = 8$이면 $255$블록, 곧 $2040$글자까지 됩니다.
:::
