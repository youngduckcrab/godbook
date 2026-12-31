---
title: 머클 서명
title_en: The Merkle Signature Scheme
aliases: [머클 서명 체계, 해시 나무 서명, 상태가 있는 서명, Merkle signature scheme, Merkle signature, stateful hash-based signature]
kind: theorem
field: information-theory
msc: ["94A62", "94A60"]
level: undergrad
summary: 일회용 서명의 열쇠 쌍을 2 의 d 제곱개 만들고 확인 열쇠들을 머클 나무로 묶어 뿌리의 값만 공개한다. 그러면 짧은 확인 열쇠 하나로 2 의 d 제곱번까지 서명할 수 있다. 위조할 확률이 두 해시족의 오차와 일회용 서명의 오차의 2 의 d 제곱배를 더한 것 이하임을 크기와 함께 증명하고, 램포트 서명으로 만들었을 때의 길이와 오차를 적는다.
requires: [digital-signature-scheme, collision-resistant-hash-function, merkle-tree, adversary-with-queries, lamport-signature]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "15.2절 끝, p. 104; 15.3절, p. 104–107, Theorem 69, p. 106"
    checked: original
    note: "일회용 서명 여러 개로 여러 번 서명하는 두 방법을 다룬다. 하나는 새 확인 열쇠에 차례로 서명하는 사슬이고, 하나는 마디마다 열쇠 쌍을 두고 자식의 확인 열쇠에 서명하는 나무이다. 이 항목은 다른 방법으로, 확인 열쇠들을 해시로 묶고 위쪽에서는 서명을 하지 않는다. 마디 하나의 일회용 서명을 추측해 위조로 바꾸는 생각은 Theorem 69 의 증명과 통한다. 함께 보낸 확인 열쇠가 서명한 사람의 것임을 따로 보여야 한다는 말이 p. 105 에 있고, '나무를 쓰지 않고 확인 열쇠를 함께 보내기만 하면'이 그 까닭을 보이는 예이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "lec_08_hash_functions_part2.md:80–107 (#merkletreefig)"
    checked: original
    note: "확인 열쇠를 묶는 머클 나무의 출처이다. 이 절은 나무를 남에게 맡긴 자료를 확인하는 데 쓴다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
서명 체계와 그 기호, 위조, 일회용 서명은 [[digital-signature-scheme|서명 체계와 위조 불가능성]], 충돌 저항은 [[collision-resistant-hash-function|충돌 저항 해시족]], 잎, 뿌리의 값 $\operatorname{root}_k$, 열기, 받아들여진다는 것은 [[merkle-tree|머클 나무]], 크기는 [[adversary-with-queries|공격자와 응답자]]의 것이다. $\kappa, \kappa', n, d \ge 1$과 $v > n$, $s \ge 0$은 정수이고
$$
\begin{aligned}
h &: \{0, 1\}^\kappa \times \{0, 1\}^{2n} \to \{0, 1\}^n, \\
h' &: \{0, 1\}^{\kappa'} \times \{0, 1\}^v \to \{0, 1\}^n
\end{aligned}
$$
은 함수이다. $\Sigma$는 메시지의 길이가 $L$, 확인 열쇠의 길이가 $v$, 서명의 길이가 $\lambda$인 서명 체계이고 서명 열쇠의 유한 확률공간은 $(\Gamma, \mu)$이다. $\Sigma$의 첫 번째 서명 $\operatorname{Sign}_1$만 쓴다. $\{0, 1\}^d$의 원소를 사전순으로 늘어놓아 $p_1, \dots, p_{2^d}$이라 하자.

**구성.** **머클 서명**(Merkle signature scheme)은 메시지의 길이가 $L$이고 서명을 $2^d$번까지 하는 다음 체계이다.

- 서명 열쇠: $k \in \{0, 1\}^\kappa$와 $k' \in \{0, 1\}^{\kappa'}$을 고르게, 잎 $p \in \{0, 1\}^d$마다 $\gamma_p$를 $(\Gamma, \mu)$에서 뽑는다. 모두 서로 독립이다.
- 확인 열쇠: $y_p = \operatorname{vk}(\gamma_p)$, $w(p) = h'_{k'}(y_p)$로 두고, 잎의 값이 $w(p)$인 머클 나무의 뿌리의 값을 $R = \operatorname{root}_k(w)$라 하자. 확인 열쇠는 $kk'R$이다.
- 서명: $M$의 $i$번째 서명은 $p = p_i$에서 $p$, $y_p$, $\operatorname{Sign}_1(\gamma_p, M)$과, 잎 $p$의 열기에 나오는 형제의 값 $a_1, \dots, a_d$를 이은 단어이다.
- 확인: $p$, $y$, $\sigma$, $a_1, \dots, a_d$를 이은 단어가 $M$의 바른 서명인 것은 정확히 $\operatorname{Ver}(y, M, \sigma) = 1$이고 $(h'_{k'}(y), a_1, \dots, a_d)$가 $R$에 대하여 잎 $p$에서 받아들여질 때이다.

다음이 성립한다.

1. (안전성) $h$와 $h'$을 계산하는 크기 $r$, $r'$인 회로가 있고, $\gamma \in \Gamma$마다 $M$에 $\operatorname{Sign}_1(\gamma, M)$을 대응시키는 함수가 조언을 받는 크기 $r_S$ 이하의 회로로 계산된다고 하자. $0 \le q \le 2^d$이고
   $$
   \begin{aligned}
   T = {}&2^d(r + r' + 9n + 3v + 4) \\
   &+ q r_S + d(2r + 34n + 3)
   \end{aligned}
   $$
   일 때, $h$가 $(s + T, \varepsilon)$-충돌 저항, $h'$이 $(s + T, \varepsilon')$-충돌 저항, $\Sigma$가 $(s + T, \varepsilon_1)$-일회용 서명이면 머클 서명은 $(s, q, \eta)$-위조 불가능이다. 여기서
   $$
   \eta = \varepsilon + \varepsilon' + 2^d\varepsilon_1
   $$
   이다.
2. (램포트 서명으로) $\Sigma$가 $f : \{0, 1\}^{n_0} \to \{0, 1\}^{m_0}$으로 만든 길이 $L$인 메시지의 [[lamport-signature|램포트 서명]]이고 $2Lm_0 > n$이라 하자. (1)의 $T$를 $v = 2Lm_0$, $r_S = L$로 구하고, 두 해시족이 (1)과 같으며 $f$가 $(s + T + L, \varepsilon_0)$-일방향이면 머클 서명은 $(s, q, \eta)$-위조 불가능이다. 여기서
   $$
   \eta = \varepsilon + \varepsilon' + 2^{d+1}L\varepsilon_0
   $$
   이다. 확인 열쇠의 길이는 $\kappa + \kappa' + n$이고 서명의 길이는 $d + 2Lm_0 + Ln_0 + dn$이다.
3. (번호를 다시 쓰면) (2)의 체계에서 $L \ge 2$이고 서명하는 쪽이 첫 번째와 두 번째 서명에 모두 잎 $p_1$을 쓰면, 크기가 $0$이고 질문을 $2$번 하며 확률 $1$로 위조하는 공격자가 있다.
:::

:::english
Signature schemes with their notation, forgery and one-time signatures are as in "signature schemes and unforgeability", collision resistance as in "collision-resistant hash families", leaves, the value of the root $\operatorname{root}_k$, openings and acceptance as in "Merkle trees", size as in "adversaries and responders". Here $\kappa, \kappa', n, d \ge 1$, $v > n$ and $s \ge 0$ are integers and
$$
\begin{aligned}
h &: \{0, 1\}^\kappa \times \{0, 1\}^{2n} \to \{0, 1\}^n, \\
h' &: \{0, 1\}^{\kappa'} \times \{0, 1\}^v \to \{0, 1\}^n
\end{aligned}
$$
are functions. Let $\Sigma$ be a signature scheme with messages of length $L$, verification keys of length $v$ and signatures of length $\lambda$, whose signing keys come from the finite probability space $(\Gamma, \mu)$. Only its first signature $\operatorname{Sign}_1$ is used. Let $p_1, \dots, p_{2^d}$ be the elements of $\{0, 1\}^d$ in lexicographic order.

**The construction.** The **Merkle signature scheme** has messages of length $L$, signs up to $2^d$ times, and is given as follows.

- Signing key: $k \in \{0, 1\}^\kappa$ and $k' \in \{0, 1\}^{\kappa'}$ are drawn uniformly, and for each leaf $p \in \{0, 1\}^d$ an element $\gamma_p$ is drawn from $(\Gamma, \mu)$, all independently.
- Verification key: put $y_p = \operatorname{vk}(\gamma_p)$ and $w(p) = h'_{k'}(y_p)$, and let $R = \operatorname{root}_k(w)$ be the value of the root of the Merkle tree whose leaves have the values $w(p)$. The verification key is $kk'R$.
- Signing: the $i$-th signature of $M$ is, with $p = p_i$, the concatenation of $p$, $y_p$, $\operatorname{Sign}_1(\gamma_p, M)$ and the values $a_1, \dots, a_d$ of the siblings in the opening of the leaf $p$.
- Verification: the concatenation of $p$, $y$, $\sigma$, $a_1, \dots, a_d$ is a valid signature of $M$ exactly when $\operatorname{Ver}(y, M, \sigma) = 1$ and $(h'_{k'}(y), a_1, \dots, a_d)$ is accepted at the leaf $p$ for $R$.

The following hold.

1. (Security) Suppose there are circuits of sizes $r$ and $r'$ computing $h$ and $h'$ and that, for each $\gamma \in \Gamma$, the function sending $M$ to $\operatorname{Sign}_1(\gamma, M)$ is computed by a circuit of size at most $r_S$ that receives advice. Let $0 \le q \le 2^d$ and
   $$
   \begin{aligned}
   T = {}&2^d(r + r' + 9n + 3v + 4) \\
   &+ q r_S + d(2r + 34n + 3).
   \end{aligned}
   $$
   If $h$ is $(s + T, \varepsilon)$-collision-resistant, $h'$ is $(s + T, \varepsilon')$-collision-resistant and $\Sigma$ is an $(s + T, \varepsilon_1)$-one-time signature, then the Merkle signature scheme is $(s, q, \eta)$-unforgeable, where
   $$
   \eta = \varepsilon + \varepsilon' + 2^d\varepsilon_1.
   $$
2. (With Lamport signatures) Let $\Sigma$ be the Lamport signature for messages of length $L$ built from $f : \{0, 1\}^{n_0} \to \{0, 1\}^{m_0}$, and let $2Lm_0 > n$. Compute $T$ of (1) with $v = 2Lm_0$ and $r_S = L$. If the two hash families are as in (1) and $f$ is $(s + T + L, \varepsilon_0)$-one-way, then the Merkle signature scheme is $(s, q, \eta)$-unforgeable, where
   $$
   \eta = \varepsilon + \varepsilon' + 2^{d+1}L\varepsilon_0.
   $$
   The verification key has length $\kappa + \kappa' + n$ and the signature has length $d + 2Lm_0 + Ln_0 + dn$.
3. (Using a number twice) If, in the scheme of (2), $L \ge 2$ and the signer uses the leaf $p_1$ for both the first and the second signature, then there is an adversary of size $0$ making $2$ queries that forges with probability $1$.
:::

## 직관

일회용 서명은 한 번밖에 쓰지 못합니다. $1024$번 서명하려면 일회용 열쇠 쌍을 $1024$개 만들면 되지만, 확인하는 사람에게 확인 열쇠 $1024$개를 모두 미리 알려야 합니다. [[merkle-tree|머클 나무]]가 이 짐을 덜어 줍니다. 확인 열쇠들을 나무의 잎에 놓고 뿌리의 값 하나만 알립니다. 서명할 때는 그 자리의 확인 열쇠와, 그것이 정말 나무에 있었다는 증거인 형제 $10$개를 함께 보냅니다.

위조하려면 둘 가운데 하나를 해야 합니다. 나무에 없던 확인 열쇠를 나무에 있었다고 속이거나, 나무에 있는 확인 열쇠에 대한 일회용 서명을 위조하거나. 앞의 것은 해시족의 충돌입니다. 뒤의 것은 일회용 서명의 위조인데, 어느 자리에서 일어날지 미리 알 수 없어 자리를 추측합니다. 그래서 $2^d$배의 손실이 생깁니다.

이 체계에는 불편한 점이 하나 있습니다. 서명하는 사람은 몇 번째까지 썼는지를 기억해야 합니다. 기억을 잃어 같은 자리를 두 번 쓰면 일회용 서명을 두 번 쓴 것이 되고, (3)처럼 깨질 수 있습니다. 컴퓨터를 옛 상태로 되돌리는 일도 위험합니다.

## 증명

:::idea
위조에 나오는 확인 열쇠가 그 잎의 진짜 확인 열쇠와 다르면, 해시값이 같은지에 따라 $h'$이나 $h$의 충돌이다. 같으면 그 잎에서 일회용 서명을 위조한 것이고, 잎의 번호를 고르게 추측해 그 잎에만 남의 확인 열쇠를 놓는다.
:::

:::hint
$h$의 충돌을 찾는 공격자는 위조에 나온 잎 $p^*$의 진짜 열기를 알아야 한다. $p^*$은 공격자가 정하므로 입력에 따라 고르는 회로가 필요하다. $2^j$개의 단어 가운데 $j$글자로 하나를 고르는 데 게이트가 몇 개 드는가?
:::

:::proof
공격자와 응답자의 번호는 "AD", 머클 나무의 번호는 "MT"를 붙여 인용한다.

$\operatorname{Sign}_1(\gamma_p, M)$은 $y_p$에 대한 바른 서명이고 MT (1)에 의해 $p$의 열기는 받아들여지므로, 정의한 것은 서명 체계이다.

**고르기.** 길이 $c$인 단어 $2^j$개 가운데 $j$글자로 적은 번호의 것을 내는 일은, 마지막 글자로 둘씩 짝지어 하나를 고르기를 되풀이하면 AD (4)에 의해 게이트 $(2^j - 1)(3c + 1)$개 이하로 된다.

**(1)** $\mathcal{A}$가 크기 $s$ 이하이고 질문을 $q$번 이하로 하는 공격자라 하자. 질문이 더 적으면 아래의 크기는 더 커지지 않으므로 $q$번이라 한다. 질문을 $M_1, \dots, M_q$, 출력을 $M^*$과 $p^*, y^*, \sigma^*, a_1^*, \dots, a_d^*$이라 하자. 위조하는 사건은 다음 셋으로 나뉜다.

- $E$: 위조하고, $h'_{k'}(y^*) \ne w(p^*)$이다.
- $E'$: 위조하고, $h'_{k'}(y^*) = w(p^*)$이지만 $y^* \ne y_{p^*}$이다.
- $E_1$: 위조하고, $y^* = y_{p^*}$이다.

아래의 세 공격자는 모두 무작위 공격자이고, 뽑은 것을 정하면 AD (2)로 크기를 센다. 마지막에 AD (1)로 뽑은 것을 고정한다. 셋 다 $\mathcal{A}$가 보는 것은 머클 서명의 응답자에게서와 분포가 같다.

$P(E) \le \varepsilon$이다. $K$를 받아 $k = K$로 하고, $k'$과 모든 $\gamma_p$를 스스로 뽑는다. $y_p$와 $w(p)$는 조언이다. 나무의 값을 $(2^d - 1)r$개, 서명을 $q r_S$개의 게이트로 구한다. $i$번째 서명에 넣을 잎과 형제의 자리는 정해져 있으므로 게이트가 들지 않는다. $\mathcal{A}$가 출력을 내면 $h'_{k'}(y^*)$을 $r'$개로 구하고, $p^*$의 진짜 열기를 고른다. 잎의 값은 $2^d$개 가운데 하나이고, 형제 $a_j$는 길이 $j$인 마디 $2^j$개의 값 가운데 하나이므로 고르기에 드는 게이트는
$$
\begin{aligned}
&\Bigl((2^d - 1) + \sum_{j=1}^{d}(2^j - 1)\Bigr)(3n + 1) \\
&\quad \le 3 \cdot 2^d(3n + 1)
\end{aligned}
$$
개 이하이다. $E$가 일어나면 $(h'_{k'}(y^*), a_1^*, \dots, a_d^*)$과 진짜 열기는 같은 $R$에 대하여 잎 $p^*$에서 모두 받아들여지고 첫 성분이 다르다. MT (2)의 (ii)에 의해 게이트 $d(2r + 34n + 3)$개를 더 써서 $h_K$의 충돌을 낸다. 모두 더하면 $s + T$ 이하이다.

$P(E') \le \varepsilon'$이다. $K'$을 받아 $k' = K'$으로 하고, $k$와 모든 $\gamma_p$를 스스로 뽑는다. $w(p) = h'_{K'}(y_p)$를 $2^d r'$개, 나무의 값을 $(2^d - 1)r$개, 서명을 $q r_S$개로 구한다. 끝에 $y_{p^*}$을 $(2^d - 1)(3v + 1)$개로 골라 $(y^*, y_{p^*})$을 낸다. $E'$이 일어나면 $h'_{K'}$의 충돌이다. 크기는 $s + T$ 이하이다.

$P(E_1) \le 2^d\varepsilon_1$이다. $\Sigma$의 응답자 $\mathcal{R}_\Sigma$에게 한 번 이하로 묻는 공격자를 만든다. 잎 $t$를 $\{0, 1\}^d$에서 고르게 뽑고, $k$, $k'$과 $p \ne t$인 $\gamma_p$를 스스로 뽑는다. $\mathcal{R}_\Sigma$의 여는 단어를 $y_t$로 한다. $w(t)$를 $r'$개, 잎 $t$에서 뿌리까지의 마디의 값을 $dr$개로 구하면 다른 마디의 값은 조언이다. $p_i = t$인 $i$번째 질문은 $\mathcal{R}_\Sigma$에게 물어 그 답을 쓰고, 다른 질문에는 $\gamma_{p_i}$로 직접 서명한다. 이것은 $q r_S$개 이하로 된다. 끝에 $(M^*, \sigma^*)$을 낸다. 크기는 $s + T$ 이하이다. $t$는 서명 열쇠 전체와 독립이고 $\mathcal{A}$가 보는 것은 $t$에 달려 있지 않으므로, $E_1$이 일어나고 $p^* = t$일 확률은 $2^{-d}P(E_1)$이다. 이때 $\sigma^*$은 $y_t$에 대한 $M^*$의 바른 서명이다. $\mathcal{R}_\Sigma$에게 물었다면 그것은 어떤 $M_i$이고 $M^* \ne M_i$이므로 $\Sigma$에서 위조한 것이다. 따라서 $2^{-d}P(E_1) \le \varepsilon_1$이다.

세 확률을 더하면 결론이다.

**(2)** [[lamport-signature|램포트 서명]]의 (3)에 의해 $r_S = L$로 둘 수 있고, 그 (1)에 의해 $\Sigma$는 $(s + T, 2L\varepsilon_0)$-일회용 서명이다. (1)에서 $\varepsilon_1 = 2L\varepsilon_0$으로 둔다. 길이는 구성에서 센다. 램포트 서명의 확인 열쇠는 $2Lm_0$글자, 서명은 $Ln_0$글자이다.

**(3)** 램포트 서명의 (2)의 공격자처럼 $0^L$과 $1^L$을 묻는다. 두 답에는 잎 $p_1$의 비밀 단어가 모두 들어 있으므로 $01^{L-1}$의 램포트 서명을 옮겨 적을 수 있다. 여기에 첫 답의 $p_1$, $y_{p_1}$과 형제의 값을 그대로 붙이면 $01^{L-1}$의 바른 서명이다.
:::

## 예시와 반례

:::example[여덟 번 서명하는 체계]
$d = 3$이면 잎이 $8$개입니다. 다섯 번째 서명은 잎 $p_5 = 100$을 씁니다. 함께 보내는 형제는 $w(0)$, $w(11)$, $w(101)$입니다. 확인하는 사람은 $h'_{k'}(y)$를 구하고 $w(101)$, $w(11)$, $w(0)$과 차례로 해시해 $R$이 나오는지 봅니다. 아홉 번째 서명은 이 체계에 없습니다.
:::

:::example[길이]
$n = n_0 = m_0 = L = \kappa = \kappa' = 256$이고 $d = 20$이면 약속한 식에서 확인 열쇠는 $768$글자입니다. 서명은 $20 + 131072 + 65536 + 5120 = 201748$글자입니다. 서명을 $2^{20}$번 할 수 있고, 서명의 대부분은 램포트 서명과 그 확인 열쇠입니다. 형제의 값은 $5120$글자뿐입니다.
:::

:::counterexample[나무를 쓰지 않고 확인 열쇠를 함께 보내기만 하면]
서명에 $y_p$를 넣어 보내되 그것이 나무에 있었다는 증거를 요구하지 않는다고 합시다. 공격자는 일회용 열쇠 쌍을 스스로 만들어 조언에 적어 오고, 새 메시지에 그 열쇠로 서명해 자기 확인 열쇠와 함께 냅니다. 질문 없이 확률 $1$로 통과합니다. 확인 열쇠를 함께 보내는 것은 공개된 짧은 값에 묶여 있을 때만 뜻이 있습니다.
:::

## 확인 질문

:::check[오차에 $2^d$이 곱해지는 것은 $\varepsilon_1$뿐인가요?]
그렇습니다. 충돌은 어느 잎에서 나오든 같은 $h$나 $h'$의 충돌이므로 자리를 추측할 필요가 없습니다. 일회용 서명은 잎마다 다른 열쇠 쌍이므로, 남이 준 확인 열쇠를 어느 잎에 놓을지 추측해야 합니다.
:::

:::check[$q = 1$이면 머클 서명을 쓸 까닭이 있나요?]
한 번만 서명한다면 $\Sigma$를 그대로 쓰는 편이 서명도 짧고 오차도 작습니다. 다만 확인 열쇠의 길이가 문제라면, 확인 열쇠의 해시값만 공개하고 서명에 확인 열쇠를 함께 보내는 방법이 있습니다. 나무에 잎이 하나만 있는 경우와 같은 생각입니다.
:::
